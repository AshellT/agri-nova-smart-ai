import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, TrendingUp, Cloud, Bot, Droplets, Sprout, LineChart } from "lucide-react";
import { Link } from "react-router-dom";
import { useChat } from "@/contexts/ChatContext";
import heroImage1 from "@/assets/hero-farming.jpg";
import heroImage2 from "@/assets/hero-farming-2.jpg";
import heroImage3 from "@/assets/hero-farming-3.jpg";
import heroImage4 from "@/assets/hero-farming-4.jpg";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [heroImage1, heroImage2, heroImage3, heroImage4];
  const { openChat } = useChat();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const highlights = [
    {
      icon: TrendingUp,
      title: "Smarter Crops",
      description: "Predict yields, improve soil health, and reduce waste using data-driven insights.",
    },
    {
      icon: Cloud,
      title: "Climate Intelligence",
      description: "Stay ahead of droughts and floods with AI-powered weather forecasts.",
    },
    {
      icon: Bot,
      title: "Empowering Farmers",
      description: "Free AI tools and knowledge that guide real-time decisions in the field.",
    },
    {
      icon: Droplets,
      title: "Water Management",
      description: "Optimize irrigation schedules and conserve water with precision farming techniques.",
    },
    {
      icon: Sprout,
      title: "Soil Health Analytics",
      description: "Monitor nutrient levels and pH balance for maximum crop productivity.",
    },
    {
      icon: LineChart,
      title: "Market Insights",
      description: "Access real-time market data and pricing trends to maximize profits.",
    },
  ];

  const testimonials = [
    {
      quote: "Smart farming isn't just about technology — it's about giving power back to the farmer.",
      author: "Tendai Chuma",
      role: "AgroTech Innovator, Harare",
    },
    {
      quote: "AI helped me increase my maize yield by 35% while using less water and fertilizer.",
      author: "Rudo Moyo",
      role: "Small-scale Farmer, Masvingo",
    },
    {
      quote: "The weather predictions saved my entire tobacco harvest from unexpected floods.",
      author: "John Ncube",
      role: "Commercial Farmer, Mutare",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Slider */}
      <section className="relative overflow-hidden h-[600px] md:h-[700px]">
        {/* Background Images Slider */}
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        
        {/* Overlay - reduced opacity */}
        <div className="absolute inset-0 gradient-hero opacity-40" />
        
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight">
              AI Could Revolutionize Agriculture — Zimbabwe's Lifeline
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
              Agriculture is the backbone of Zimbabwe's economy. But with climate change, resource limits, and unpredictable seasons, traditional methods are no longer enough. Artificial Intelligence can transform farming into a smart, sustainable, and profitable industry for every Zimbabwean.
            </p>
            <div className="pt-4">
              <Link to="/about">
                <Button variant="hero" size="xl" className="group">
                  🌱 Explore the Future of Smart Farming
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-smooth" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights - 6 Cards */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Transforming Agriculture with AI
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {highlights.slice(0, 3).map((item, index) => (
              <Card
                key={index}
                className="p-8 shadow-soft hover:shadow-glow transition-smooth border-border hover:border-primary/50 group"
              >
                <div className="w-14 h-14 rounded-lg gradient-hero flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <item.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.slice(3, 6).map((item, index) => (
              <Card
                key={index + 3}
                className="p-8 shadow-soft hover:shadow-glow transition-smooth border-border hover:border-primary/50 group"
              >
                <div className="w-14 h-14 rounded-lg gradient-earth flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <item.icon className="h-7 w-7 text-secondary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Statement - Modernized */}
      <section className="py-32 gradient-subtle relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ 
            backgroundImage: `url(${heroImage1})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Our Vision
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            </div>
            <Card className="p-12 md:p-16 shadow-elegant backdrop-blur-sm bg-card/90 border-2 border-primary/20">
              <blockquote className="text-center space-y-6">
                <p className="text-2xl md:text-3xl text-foreground leading-relaxed font-light italic">
                  "AI is not replacing farmers — it's empowering them. By combining traditional wisdom with digital intelligence, Zimbabwe can lead Africa's next agricultural revolution."
                </p>
                <div className="flex items-center justify-center gap-2 pt-6">
                  <div className="w-16 h-0.5 bg-primary" />
                  <Sprout className="h-6 w-6 text-primary" />
                  <div className="w-16 h-0.5 bg-primary" />
                </div>
              </blockquote>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials - 3 Cards */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Voices from the Field
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 shadow-soft hover:shadow-glow transition-smooth border-l-4 border-primary">
                <blockquote className="space-y-4">
                  <p className="text-lg text-foreground italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <footer className="space-y-1 pt-4 border-t border-border">
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </footer>
                </blockquote>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of Zimbabwean farmers using AI to grow smarter, not harder.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={openChat}
              variant="hero" 
              size="lg" 
              className="bg-card text-foreground hover:bg-card/90"
            >
              Try AI Chatbot
            </Button>
            <Link to="/contact">
              <Button variant="hero" size="lg" className="bg-secondary hover:bg-secondary/90">
                Get Involved
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
