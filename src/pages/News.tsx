import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Calendar, 
  ArrowRight, 
  Clock, 
  User, 
  Eye, 
  Share2, 
  BookOpen,
  TrendingUp,
  Globe,
  Sparkles,
  X
} from "lucide-react";
import heroFarming from "@/assets/hero-farming-4.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const newsArticles = [
    {
      id: 1,
      title: "Harare Startup Builds Solar-Powered Irrigation AI System",
      date: "March 15, 2024",
      category: "Innovation",
      excerpt: "Local tech startup launches affordable AI-driven irrigation system powered entirely by solar energy, bringing smart farming to off-grid communities.",
      content: "A groundbreaking solar-powered irrigation system has been developed by a Harare-based startup, revolutionizing how farmers in off-grid areas manage their crops. The system uses advanced AI algorithms to optimize water usage, reducing consumption by 60% while increasing crop yields by 35%. The technology is particularly beneficial for smallholder farmers who previously relied on manual irrigation methods. The startup has already deployed 50 systems across rural Zimbabwe, with plans to expand to neighboring countries. Each system costs approximately $200, making it accessible to local farming communities. The AI component learns from local weather patterns and soil conditions to provide personalized irrigation schedules.",
      tags: ["AI", "Zimbabwe", "Innovation"],
      image: gallery1,
      author: "Sarah Moyo",
      readTime: "5 min read",
      views: 1240,
      featured: true
    },
    {
      id: 2,
      title: "New Government Grants for Climate-Resilient Farming",
      date: "March 10, 2024",
      category: "Policy",
      excerpt: "Ministry of Agriculture announces $5M grant program supporting farmers adopting climate-smart technologies and AI-based crop management.",
      content: "The Zimbabwean government has launched a comprehensive $5 million grant program aimed at supporting farmers in adopting climate-resilient agricultural practices. The initiative focuses on promoting AI-based crop management systems, precision agriculture technologies, and sustainable farming methods. Eligible farmers can receive up to $2,000 in funding to purchase smart sensors, weather monitoring equipment, and AI-powered decision support tools. The program also includes training workshops on climate-smart agriculture and digital farming techniques. Applications are open to all registered farmers, with priority given to women and youth-led farming initiatives. The grants are expected to benefit over 10,000 farmers across the country.",
      tags: ["Climate", "Policy", "Zimbabwe"],
      image: gallery2,
      author: "Dr. Tapiwa Chikwava",
      readTime: "7 min read",
      views: 890,
      featured: false
    },
    {
      id: 3,
      title: "African AI Labs Train Farmers in Digital Tools",
      date: "March 5, 2024",
      category: "Education",
      excerpt: "Pan-African initiative brings free AI literacy workshops to rural farming communities across Zimbabwe, Zambia, and Malawi.",
      content: "A pan-African initiative is bringing free AI literacy workshops to rural farming communities across Southern Africa. The program, led by African AI Labs, aims to bridge the digital divide by teaching farmers how to use AI-powered agricultural tools and mobile applications. Over 2,000 farmers have already participated in the workshops, learning about soil analysis apps, weather prediction tools, and crop disease identification systems. The training is conducted in local languages including Shona, Ndebele, and Chichewa. Participants receive certificates upon completion and ongoing support through a dedicated helpline. The initiative is funded by international development organizations and has plans to expand to 15 African countries by 2025.",
      tags: ["AI", "Education", "AgriTech"],
      image: gallery3,
      author: "Prof. Amara Ncube",
      readTime: "6 min read",
      views: 1560,
      featured: true
    },
    {
      id: 4,
      title: "AI Predicts Record Maize Harvest Despite Drought Concerns",
      date: "February 28, 2024",
      category: "Research",
      excerpt: "University of Zimbabwe researchers use machine learning models to forecast above-average yields through optimized planting schedules.",
      content: "Researchers at the University of Zimbabwe have developed a machine learning model that predicts maize harvest yields with 92% accuracy. The AI system analyzes historical weather data, soil conditions, and planting patterns to optimize crop schedules and maximize yields. Despite initial drought concerns, the model predicted a 15% increase in maize production for the 2024 season. The research team used satellite imagery and ground sensors to collect data from 500 farms across the country. The AI recommendations include optimal planting dates, fertilizer application timing, and irrigation schedules. The technology is being made available to farmers through a mobile app that provides personalized farming advice based on their specific location and conditions.",
      tags: ["AI", "Research", "Zimbabwe"],
      image: gallery1,
      author: "Dr. Chenai Mukamuri",
      readTime: "8 min read",
      views: 2100,
      featured: false
    },
    {
      id: 5,
      title: "Mobile App Connects 10,000 Farmers to Weather AI",
      date: "February 20, 2024",
      category: "Technology",
      excerpt: "New mobile application provides real-time AI weather predictions in Shona and Ndebele, reaching farmers across all provinces.",
      content: "A new mobile application has successfully connected over 10,000 farmers across Zimbabwe to AI-powered weather prediction services. The app, available in Shona and Ndebele, provides real-time weather forecasts, crop disease alerts, and farming recommendations. The AI system processes data from 200 weather stations across the country to deliver hyperlocal weather predictions. Farmers receive push notifications about rainfall, temperature changes, and potential pest outbreaks. The app also includes a community feature where farmers can share experiences and ask questions. Since its launch, the app has helped farmers avoid crop losses worth over $2 million by providing timely weather warnings. The technology is free to use and works on basic smartphones, making it accessible to farmers in remote areas.",
      tags: ["Mobile", "AI", "Weather"],
      image: gallery2,
      author: "Tendai Mupfumira",
      readTime: "4 min read",
      views: 3200,
      featured: true
    },
    {
      id: 6,
      title: "Drone Technology Revolutionizes Pest Detection",
      date: "February 12, 2024",
      category: "Innovation",
      excerpt: "AI-powered drones scan fields for early pest infestations, reducing crop losses by 40% in pilot programs.",
      content: "AI-powered drones are revolutionizing pest detection in Zimbabwean agriculture, with pilot programs showing a 40% reduction in crop losses. The drones use multispectral imaging and machine learning algorithms to identify pest infestations before they become visible to the human eye. Each drone can scan 100 hectares in just 30 minutes, providing detailed maps of affected areas. The technology can detect over 50 different pest species and diseases, including fall armyworm, which has been a major threat to maize crops. Farmers receive detailed reports with specific treatment recommendations and cost estimates. The service is available on a subscription basis, with packages starting at $50 per month for small farms. The drones are operated by trained technicians and can be deployed within 24 hours of a request.",
      tags: ["Drones", "AI", "Innovation"],
      image: gallery3,
      author: "Engineer Kudakwashe Moyo",
      readTime: "6 min read",
      views: 1800,
      featured: false
    },
  ];

  const categories = ["All", "Innovation", "Policy", "Education", "Research", "Technology"];

  const filteredArticles = selectedCategory === "All" 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Innovation": return "bg-blue-100 text-blue-800";
      case "Policy": return "bg-green-100 text-green-800";
      case "Education": return "bg-purple-100 text-purple-800";
      case "Research": return "bg-orange-100 text-orange-800";
      case "Technology": return "bg-cyan-100 text-cyan-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header with Background */}
      <section className="relative py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroFarming})` }}
        />
        <div className="absolute inset-0 gradient-hero opacity-70" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-20 h-20 rounded-2xl bg-card/20 backdrop-blur-sm flex items-center justify-center shadow-glow border border-white/20">
                  <BookOpen className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-yellow-400" />
                  <span className="text-lg font-semibold text-primary-foreground">Latest Updates</span>
                </div>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
                News & Innovations
              </h1>
              <p className="text-2xl text-primary-foreground/90 drop-shadow-md mb-8">
                AI and AgriTech News Across Zimbabwe & Africa
              </p>
              <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
                Stay informed with the latest breakthroughs in agricultural innovation, policy updates, and technological advancements shaping the future of farming.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <TrendingUp className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">{newsArticles.length}</div>
                <div className="text-sm text-primary-foreground/80">Latest Articles</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Globe className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">6</div>
                <div className="text-sm text-primary-foreground/80">Categories</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Eye className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">12.8K</div>
                <div className="text-sm text-primary-foreground/80">Total Views</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Clock className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">Daily</div>
                <div className="text-sm text-primary-foreground/80">Updates</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Subtitle */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-muted-foreground">
              Stay updated with the latest breakthroughs in agricultural innovation, policy, and sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="transition-all duration-200 hover:scale-105"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <Card
                  key={article.id}
                  className="overflow-hidden shadow-soft hover:shadow-glow transition-smooth group"
                >
                  {/* Article Image */}
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge className={`${getCategoryColor(article.category)} border-0`}>
                        {article.category}
                      </Badge>
                    </div>
                    {article.featured && (
                      <div className="absolute top-4 right-4">
                        <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                          <Sparkles className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    {/* Article Meta */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    {/* Article Title */}
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth line-clamp-2">
                      {article.title}
                    </h3>

                    {/* Article Excerpt */}
                    <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>

                    {/* Article Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {article.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Article Stats */}
                    <div className="flex items-center justify-between mb-4 pt-4 border-t border-border">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          <span>{article.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span>{article.views.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Read More Button with Modal */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="w-full group/btn"
                          onClick={() => setSelectedArticle(article)}
                        >
                          Read More
                          <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-smooth" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <div className="flex items-center gap-2 mb-4">
                            <Badge className={`${getCategoryColor(article.category)} border-0`}>
                              {article.category}
                            </Badge>
                            {article.featured && (
                              <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                                <Sparkles className="h-3 w-3 mr-1" />
                                Featured
                              </Badge>
                            )}
                          </div>
                          <DialogTitle className="text-2xl font-bold text-foreground mb-4">
                            {article.title}
                          </DialogTitle>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{article.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{article.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{article.readTime}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              <span>{article.views.toLocaleString()} views</span>
                            </div>
                          </div>
                        </DialogHeader>
                        
                        {/* Article Image in Modal */}
                        <div className="aspect-video relative overflow-hidden rounded-lg mb-6">
                          <img 
                            src={article.image} 
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Article Content */}
                        <div className="prose prose-lg max-w-none">
                          <p className="text-muted-foreground leading-relaxed mb-6">
                            {article.content}
                          </p>
                        </div>

                        {/* Article Tags in Modal */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {article.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-sm">
                              #{tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-4 pt-6 border-t border-border">
                          <Button className="flex-1">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share Article
                          </Button>
                          <Button variant="outline">
                            Save for Later
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </Card>
              ))}
            </div>

            {/* No Results Message */}
            {filteredArticles.length === 0 && (
              <div className="text-center py-16">
                <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No articles found</h3>
                <p className="text-muted-foreground">
                  No articles found in the "{selectedCategory}" category. Try selecting a different category.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center shadow-glow">
                  <Sparkles className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">Featured Articles</h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Discover our most popular and impactful stories that are shaping the future of agriculture in Zimbabwe.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {newsArticles.filter(article => article.featured).map((article) => (
                <Card key={article.id} className="overflow-hidden shadow-soft hover:shadow-glow transition-smooth group">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-yellow-500 text-white border-0">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge className={`${getCategoryColor(article.category)} border-0`}>
                        {article.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{article.views.toLocaleString()} views</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {article.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                      <Button variant="outline" className="group/btn">
                        Read Full Story
                        <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-smooth" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News Categories Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-6">Explore by Category</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Dive deep into specific areas of agricultural innovation and technology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.slice(1).map((category) => {
                const categoryArticles = newsArticles.filter(article => article.category === category);
                const categoryColor = getCategoryColor(category);
                
                return (
                  <Card key={category} className="p-8 shadow-soft hover:shadow-glow transition-smooth group cursor-pointer"
                        onClick={() => setSelectedCategory(category)}>
                    <div className="text-center">
                      <div className={`w-16 h-16 rounded-2xl ${categoryColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-smooth`}>
                        <BookOpen className="h-8 w-8" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{category}</h3>
                      <p className="text-muted-foreground mb-4">
                        {categoryArticles.length} {categoryArticles.length === 1 ? 'article' : 'articles'}
                      </p>
                      <div className="space-y-2">
                        {categoryArticles.slice(0, 3).map((article, index) => (
                          <div key={index} className="text-sm text-muted-foreground text-left">
                            • {article.title.length > 50 ? article.title.substring(0, 50) + '...' : article.title}
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" className="mt-6 w-full group/btn">
                        View All {category} Articles
                        <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-smooth" />
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-6">Latest Updates Timeline</h2>
              <p className="text-xl text-muted-foreground">
                Stay up-to-date with the most recent developments in agricultural technology.
              </p>
            </div>

            <div className="space-y-8">
              {newsArticles.slice(0, 5).map((article, index) => (
                <Card key={article.id} className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-primary font-bold">{index + 1}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <Badge className={`${getCategoryColor(article.category)} border-0`}>
                          {article.category}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{article.date}</span>
                        {article.featured && (
                          <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                            <Sparkles className="h-3 w-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2 hover:text-primary transition-smooth cursor-pointer">
                        {article.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>By {article.author}</span>
                          <span>{article.readTime}</span>
                          <span>{article.views.toLocaleString()} views</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          Read More
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-card/20 backdrop-blur-sm flex items-center justify-center shadow-glow border border-white/20">
                <BookOpen className="h-8 w-8 text-primary-foreground" />
              </div>
              <h2 className="text-4xl font-bold text-primary-foreground">Stay Updated</h2>
            </div>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Don't miss out on the latest agricultural innovations and breakthroughs. 
              Bookmark this page and check back regularly for new articles and updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="h-14 text-lg px-8 bg-card text-foreground hover:bg-card/90">
                <BookOpen className="h-5 w-5 mr-2" />
                Browse All Articles
              </Button>
              <Button variant="outline" size="lg" className="h-14 text-lg px-8 border-white/20 text-primary-foreground hover:bg-white/10">
                <Share2 className="h-5 w-5 mr-2" />
                Share This Page
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default News;
