import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Upload, 
  MessageCircle, 
  Image as ImageIcon, 
  Heart, 
  Share2, 
  Calendar, 
  MapPin, 
  Star,
  TrendingUp,
  Award,
  Clock,
  Globe,
  ChevronRight,
  Sparkles,
  BookOpen,
  Video,
  Mic,
  Camera
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import communityBg from "@/assets/community-bg.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const Community = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    story: "",
  });
  const [beforeImage, setBeforeImage] = useState<File | null>(null);
  const [afterImage, setAfterImage] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState<'stories' | 'events' | 'resources'>('stories');
  const [likedStories, setLikedStories] = useState<Set<number>>(new Set());
  const [stats, setStats] = useState({
    totalMembers: 1250,
    storiesShared: 89,
    eventsHosted: 12,
    resourcesAvailable: 45
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Story Submitted!",
      description: "Thank you for sharing your experience with our community.",
    });
    setFormData({ name: "", email: "", story: "" });
    setBeforeImage(null);
    setAfterImage(null);
  };

  const communityStories = [
    {
      id: 1,
      name: "Tinotenda from Masvingo",
      story: "Used an AI soil app to improve maize yields by 20%",
      image: gallery1,
      location: "Masvingo, Zimbabwe",
      likes: 24,
      comments: 8,
      date: "2 days ago",
      category: "Success Story",
      verified: true
    },
    {
      id: 2,
      name: "Ashell in Bulawayo",
      story: "Built a home sensor to track soil moisture using recycled parts",
      image: gallery2,
      location: "Bulawayo, Zimbabwe",
      likes: 18,
      comments: 12,
      date: "5 days ago",
      category: "Innovation",
      verified: true
    },
    {
      id: 3,
      name: "Kimberly from Mutare",
      story: "Implemented AI weather predictions and saved crops from unexpected drought",
      image: gallery3,
      location: "Mutare, Zimbabwe",
      likes: 31,
      comments: 15,
      date: "1 week ago",
      category: "Weather Tech",
      verified: true
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "AI Farming Workshop",
      date: "March 15, 2024",
      time: "10:00 AM",
      location: "Harare Agricultural Center",
      attendees: 45,
      type: "Workshop"
    },
    {
      id: 2,
      title: "Soil Health Webinar",
      date: "March 20, 2024",
      time: "2:00 PM",
      location: "Online",
      attendees: 120,
      type: "Webinar"
    },
    {
      id: 3,
      title: "Farm Innovation Expo",
      date: "March 25, 2024",
      time: "9:00 AM",
      location: "Bulawayo Trade Fair",
      attendees: 200,
      type: "Expo"
    }
  ];

  const resources = [
    {
      id: 1,
      title: "AI Farming Guide",
      type: "PDF Guide",
      downloads: 156,
      icon: BookOpen
    },
    {
      id: 2,
      title: "Soil Testing Tutorial",
      type: "Video",
      downloads: 89,
      icon: Video
    },
    {
      id: 3,
      title: "Weather Prediction Podcast",
      type: "Audio",
      downloads: 67,
      icon: Mic
    }
  ];

  const toggleLike = (storyId: number) => {
    const newLikedStories = new Set(likedStories);
    if (newLikedStories.has(storyId)) {
      newLikedStories.delete(storyId);
    } else {
      newLikedStories.add(storyId);
    }
    setLikedStories(newLikedStories);
  };

  return (
    <div className="min-h-screen">
      {/* Header with Background */}
      <section className="relative py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${communityBg})` }}
        />
        <div className="absolute inset-0 gradient-hero opacity-60" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-20 h-20 rounded-2xl bg-card/20 backdrop-blur-sm flex items-center justify-center shadow-glow border border-white/20">
                  <Users className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-yellow-400" />
                  <span className="text-lg font-semibold text-primary-foreground">Verified Community</span>
                </div>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
                Our Farming Community
              </h1>
              <p className="text-2xl text-primary-foreground/90 drop-shadow-md mb-8">
                Share, Learn, and Grow Together
              </p>
              <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
                Join Zimbabwe's most active agricultural community. Connect with fellow farmers, share innovations, and access exclusive resources.
              </p>
            </div>

            {/* Community Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Users className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">{stats.totalMembers.toLocaleString()}</div>
                <div className="text-sm text-primary-foreground/80">Active Members</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <BookOpen className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">{stats.storiesShared}</div>
                <div className="text-sm text-primary-foreground/80">Stories Shared</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Calendar className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">{stats.eventsHosted}</div>
                <div className="text-sm text-primary-foreground/80">Events Hosted</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Award className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">{stats.resourcesAvailable}</div>
                <div className="text-sm text-primary-foreground/80">Resources</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xl text-muted-foreground leading-relaxed">
              Real farmers. Real stories. Real innovation. Zimbabwe's agricultural success depends on collaboration — between people, data, and technology.
            </p>
          </div>
        </div>
      </section>

      {/* Share Your Story - Enhanced */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center">
                <Upload className="h-7 w-7 text-primary-foreground" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Share Your Story</h2>
            </div>

            <Card className="p-10 shadow-elegant">
              <p className="text-lg text-muted-foreground mb-8">
                Farmers, students, and innovators can submit their stories, before/after photos, and innovation ideas:
              </p>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-3 text-foreground">
                      Your Name
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      required
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3 text-foreground">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      required
                      className="h-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3 text-foreground">
                    Your Story
                  </label>
                  <Textarea
                    value={formData.story}
                    onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                    placeholder="Share how AI helped your farm, an innovation idea, or your farming journey..."
                    rows={6}
                    required
                    className="resize-none"
                  />
                </div>

                {/* Before/After Image Upload */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-3 text-foreground">
                      Before Photo (Optional)
                    </label>
                    <Card className="p-6 border-2 border-dashed border-border hover:border-primary transition-smooth cursor-pointer">
                      <label className="cursor-pointer flex flex-col items-center gap-3">
                        <ImageIcon className="h-10 w-10 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground text-center">
                          {beforeImage ? beforeImage.name : "Click to upload before photo"}
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setBeforeImage(e.target.files?.[0] || null)}
                          className="hidden"
                        />
                      </label>
                    </Card>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3 text-foreground">
                      After Photo (Optional)
                    </label>
                    <Card className="p-6 border-2 border-dashed border-border hover:border-primary transition-smooth cursor-pointer">
                      <label className="cursor-pointer flex flex-col items-center gap-3">
                        <ImageIcon className="h-10 w-10 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground text-center">
                          {afterImage ? afterImage.name : "Click to upload after photo"}
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setAfterImage(e.target.files?.[0] || null)}
                          className="hidden"
                        />
                      </label>
                    </Card>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full h-14 text-lg">
                  Submit Your Story
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Content - Tabbed Interface */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Community Hub
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Discover stories, events, and resources from our farming community
              </p>
              
              {/* Tab Navigation */}
              <div className="flex justify-center mb-12">
                <div className="bg-muted/30 p-2 rounded-xl">
                  <div className="flex gap-2">
                    <Button
                      variant={activeTab === 'stories' ? 'default' : 'ghost'}
                      onClick={() => setActiveTab('stories')}
                      className="px-6 py-3"
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Stories
                    </Button>
                    <Button
                      variant={activeTab === 'events' ? 'default' : 'ghost'}
                      onClick={() => setActiveTab('events')}
                      className="px-6 py-3"
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Events
                    </Button>
                    <Button
                      variant={activeTab === 'resources' ? 'default' : 'ghost'}
                      onClick={() => setActiveTab('resources')}
                      className="px-6 py-3"
                    >
                      <Award className="h-4 w-4 mr-2" />
                      Resources
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'stories' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {communityStories.map((story) => (
                  <Card key={story.id} className="overflow-hidden shadow-soft hover:shadow-glow transition-smooth group">
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={story.image} 
                        alt={story.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="bg-card/80 backdrop-blur-sm">
                          {story.category}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        {story.verified && (
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                            <Star className="h-4 w-4 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-xl text-foreground">{story.name}</h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {story.date}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {story.location}
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-4">{story.story}</p>
                      
                      {/* Engagement Stats */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => toggleLike(story.id)}
                            className={`flex items-center gap-2 text-sm transition-colors ${
                              likedStories.has(story.id) ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${likedStories.has(story.id) ? 'fill-current' : ''}`} />
                            {story.likes + (likedStories.has(story.id) ? 1 : 0)}
                          </button>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MessageCircle className="h-4 w-4" />
                            {story.comments}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'events' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {upcomingEvents.map((event) => (
                  <Card key={event.id} className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                    <div className="flex items-start justify-between mb-4">
                      <Badge variant="outline" className="mb-2">
                        {event.type}
                      </Badge>
                      <div className="text-sm text-muted-foreground">
                        {event.attendees} attending
                      </div>
                    </div>
                    <h3 className="font-bold text-xl mb-3 text-foreground">{event.title}</h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </div>
                    </div>
                    <Button className="w-full">
                      Register Now
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {resources.map((resource) => {
                  const IconComponent = resource.icon;
                  return (
                    <Card key={resource.id} className="p-6 shadow-soft hover:shadow-glow transition-smooth group">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg mb-2 text-foreground">{resource.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{resource.type}</p>
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                              {resource.downloads} downloads
                            </div>
                            <Button variant="outline" size="sm">
                              Download
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Collaborate & Learn - Enhanced */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center shadow-glow">
                  <MessageCircle className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">Connect & Collaborate</h2>
              </div>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Join our vibrant community platforms to exchange ideas, share experiences, and grow together with fellow Zimbabwean farmers.
              </p>
            </div>

            {/* Social Platform Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="p-8 shadow-soft hover:shadow-glow transition-smooth group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">WhatsApp Group</h3>
                    <p className="text-sm text-muted-foreground">Real-time discussions</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">
                  Join our active WhatsApp community for instant updates, quick questions, and daily farming discussions.
                </p>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    850+ members
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    Always active
                  </div>
                </div>
                <Button 
                  className="w-full h-12 text-lg"
                  onClick={() => window.open('https://chat.whatsapp.com/Chvk7FZ2vJd9MWbhU2ONqj?mode=ems_copy_t', '_blank')}
                >
                  Join WhatsApp Group
                  <ChevronRight className="h-5 w-5 ml-2" />
                </Button>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-smooth group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Globe className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Telegram Channel</h3>
                    <p className="text-sm text-muted-foreground">News & resources</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">
                  Follow our Telegram channel for curated content, announcements, and educational resources.
                </p>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    400+ subscribers
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <TrendingUp className="h-4 w-4" />
                    Growing fast
                  </div>
                </div>
                <Button 
                  variant="secondary"
                  className="w-full h-12 text-lg"
                  onClick={() => window.open('https://t.me/+Zbv4jhrMuDIwM2M0', '_blank')}
                >
                  Join Telegram Channel
                  <ChevronRight className="h-5 w-5 ml-2" />
                </Button>
              </Card>
            </div>

            {/* Community Guidelines */}
            <Card className="p-8 bg-accent/30 border-accent">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Community Guidelines</h3>
                  <p className="text-foreground leading-relaxed">
                    Our groups are moderated spaces for respectful knowledge sharing and community support. 
                    We encourage constructive discussions, helpful advice, and celebrating each other's successes. 
                    Please be kind, respectful, and follow our community standards.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;
