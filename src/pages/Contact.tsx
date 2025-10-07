import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Send, 
  Users, 
  Globe, 
  Phone, 
  MapPin, 
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Heart,
  Target,
  Award,
  MessageCircle,
  Calendar,
  User,
  Building,
  Lightbulb,
  Handshake
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroFarming from "@/assets/hero-farming.jpg";

const Contact = () => {
  const { toast } = useToast();
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission delay
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. We'll get back to you within 24 hours.",
        variant: "default"
      });
      setContactForm({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 2000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Subscribed!",
      description: "You'll receive our latest updates and success stories.",
      variant: "default"
    });
    setNewsletterEmail("");
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "ashell.gonese@outlook.com",
      description: "Send us an email anytime"
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+263 784 665 445",
      description: "Mon-Fri 9AM-6PM CAT"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: "Harare, Zimbabwe",
      description: "Agricultural Innovation Hub"
    },
    {
      icon: Clock,
      title: "Response Time",
      value: "Within 24 Hours",
      description: "We respond to all inquiries quickly"
    }
  ];

  const partnershipTypes = [
    {
      icon: User,
      title: "Individual Researchers",
      description: "Share data, collaborate on studies, and validate AI models",
      benefits: ["Data sharing", "Research collaboration", "AI model validation"],
      color: "bg-blue-100 text-blue-800"
    },
    {
      icon: Building,
      title: "Organizations & NGOs",
      description: "Fund projects, provide resources, and scale impact",
      benefits: ["Project funding", "Resource provision", "Impact scaling"],
      color: "bg-green-100 text-green-800"
    },
    {
      icon: Lightbulb,
      title: "Developers & Tech",
      description: "Build open-source tools and contribute to our tech stack",
      benefits: ["Open-source development", "Tech contributions", "Innovation"],
      color: "bg-purple-100 text-purple-800"
    },
    {
      icon: Handshake,
      title: "Strategic Partners",
      description: "Long-term partnerships for sustainable agricultural growth",
      benefits: ["Strategic planning", "Long-term growth", "Sustainable impact"],
      color: "bg-orange-100 text-orange-800"
    }
  ];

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
                  <MessageCircle className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-yellow-400" />
                  <span className="text-lg font-semibold text-primary-foreground">Get Involved</span>
                </div>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
                Join Zimbabwe's Smart Farming Revolution
              </h1>
              <p className="text-2xl text-primary-foreground/90 drop-shadow-md mb-8">
                Get Involved. Make a Difference. Transform Agriculture.
              </p>
              <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
                Connect with us to be part of the agricultural transformation. Whether you're a farmer, researcher, developer, or organization, there's a place for you in our mission.
              </p>
            </div>

            {/* Quick Contact Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Heart className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">500+</div>
                <div className="text-sm text-primary-foreground/80">Active Partners</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Target className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">50+</div>
                <div className="text-sm text-primary-foreground/80">Projects Completed</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Award className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">95%</div>
                <div className="text-sm text-primary-foreground/80">Success Rate</div>
              </Card>
              <Card className="p-6 bg-card/20 backdrop-blur-sm border border-white/20 text-center">
                <Users className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary-foreground">24/7</div>
                <div className="text-sm text-primary-foreground/80">Support Available</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section id="contact-form" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center shadow-glow">
                  <Mail className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">Get in Touch</h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Ready to join the agricultural revolution? We'd love to hear from you. Send us a message and let's discuss how we can work together.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Information */}
              <div className="lg:col-span-1">
                <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => {
                    const IconComponent = info.icon;
                    return (
                      <Card key={index} className="p-6 shadow-soft hover:shadow-glow transition-smooth group">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <IconComponent className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                            <p className="text-lg font-medium text-primary mb-1">{info.value}</p>
                            <p className="text-sm text-muted-foreground">{info.description}</p>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="p-8 shadow-soft h-full flex flex-col">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">Send us a Message</h3>
                    <p className="text-muted-foreground">
                      Fill out the form below and we'll get back to you within 24 hours.
                    </p>
                  </div>

                  <form 
                    action="https://formsubmit.co/ashell.gonese@outlook.com" 
                    method="POST"
                    onSubmit={handleContactSubmit}
                    className="space-y-6 flex-1 flex flex-col"
                  >
                    {/* Hidden fields for FormSubmit.co */}
                    <input type="hidden" name="_subject" value="New Contact Form Submission - AgriNova ZW" />
                    <input type="hidden" name="_next" value="https://agrinova-zw.vercel.app/contact" />
                    <input type="hidden" name="_captcha" value="false" />
                    <input type="hidden" name="_template" value="table" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">
                          Your Name *
                        </label>
                        <Input
                          name="name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Enter your full name"
                          required
                          className="h-12"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">
                          Email Address *
                        </label>
                        <Input
                          type="email"
                          name="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="your@email.com"
                          required
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col">
                      <label className="block text-sm font-medium mb-2 text-foreground">
                        How would you like to contribute? *
                      </label>
                      <Textarea
                        name="message"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Share your ideas, questions, or how you'd like to get involved in Zimbabwe's agricultural transformation..."
                        rows={6}
                        required
                        className="resize-none flex-1"
                      />
                    </div>

                    <div className="flex items-center gap-4 mt-6">
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="flex-1 h-12"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                      <div className="text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 inline mr-1" />
                        Secure & Private
                      </div>
                    </div>
                  </form>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter & Social Links */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Newsletter */}
              <Card className="p-8 shadow-soft">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Stay Informed</h2>
                </div>
                <p className="text-muted-foreground mb-6">
                  Subscribe to our newsletter for workshops, updates, and success stories from Zimbabwean farmers.
                </p>

                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  <div className="flex gap-3">
                    <Input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="flex-1 h-12"
                      required
                    />
                    <Button type="submit" size="lg" className="h-12 px-8">
                      Subscribe
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Join 2,500+ farmers already subscribed. No spam, unsubscribe anytime.
                  </p>
                </form>
              </Card>

              {/* Social Links */}
              <Card className="p-8 shadow-soft">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Globe className="h-6 w-6 text-accent" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Connect With Us</h2>
                </div>
                <p className="text-muted-foreground mb-6">
                  Follow us on social media for daily updates, farming tips, and community discussions.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="h-12 justify-start"
                    onClick={() => window.open('https://www.linkedin.com/in/ashell-t-gonese-832570386', '_blank')}
                  >
                    <div className="w-6 h-6 bg-blue-600 rounded mr-3 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">in</span>
                    </div>
                    LinkedIn
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="h-12 justify-start"
                    onClick={() => window.open('https://github.com/ashellt', '_blank')}
                  >
                    <div className="w-6 h-6 bg-gray-800 rounded mr-3 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">GH</span>
                    </div>
                    GitHub
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="h-12 justify-start"
                    onClick={() => window.open('https://wa.me/263784665445', '_blank')}
                  >
                    <div className="w-6 h-6 bg-green-600 rounded mr-3 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">W</span>
                    </div>
                    WhatsApp
                  </Button>
                  <Button size="lg" variant="outline" className="h-12 justify-start">
                    <div className="w-6 h-6 bg-red-600 rounded mr-3 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">▶</span>
                    </div>
                    YouTube
                  </Button>
                </div>
              </Card>
            </div>

            {/* Final CTA */}
            <div className="text-center mt-16">
              <Card className="p-12 bg-primary/5 border-primary/20">
                <div className="max-w-4xl mx-auto">
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center shadow-glow">
                      <Heart className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h2 className="text-3xl font-bold text-foreground">Ready to Make a Difference?</h2>
                  </div>
                  <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                    Join Zimbabwe's agricultural revolution today. Whether you're a farmer, researcher, developer, or simply passionate about sustainable agriculture, 
                    there's a place for you in our mission to transform farming through AI and technology.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg" 
                      className="h-14 text-lg px-8"
                      onClick={() => {
                        // Scroll to the contact form
                        const formSection = document.getElementById('contact-form');
                        if (formSection) {
                          formSection.scrollIntoView({ behavior: 'smooth' });
                        }
                        toast({
                          title: "Let's Get Started!",
                          description: "Fill out the contact form below to begin your journey with AgriNova ZW.",
                          variant: "default"
                        });
                      }}
                    >
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Get Started Today
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="h-14 text-lg px-8"
                      onClick={() => {
                        // Open WhatsApp for scheduling
                        window.open('https://wa.me/263784665445?text=Hi%20Ashell,%20I%27d%20like%20to%20schedule%20a%20call%20to%20discuss%20partnership%20opportunities%20with%20AgriNova%20ZW.', '_blank');
                        toast({
                          title: "Opening WhatsApp",
                          description: "You'll be redirected to WhatsApp to schedule your call.",
                          variant: "default"
                        });
                      }}
                    >
                      <Calendar className="h-5 w-5 mr-2" />
                      Schedule a Call
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
