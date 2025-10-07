import { Card } from "@/components/ui/card";
import { Droplets, Database, DollarSign, Target, Eye, TrendingDown } from "lucide-react";
import aboutBg from "@/assets/about-bg.jpg";

const About = () => {
  const challenges = [
    {
      icon: Droplets,
      title: "Drought & Rainfall Uncertainty",
      description: "Climate unpredictability threatens every planting season.",
    },
    {
      icon: TrendingDown,
      title: "Soil Degradation",
      description: "Nutrient loss and poor monitoring reduce yield potential.",
    },
    {
      icon: Database,
      title: "Limited Data Access",
      description: "Farmers often rely on guesswork, not information.",
    },
    {
      icon: DollarSign,
      title: "Resource Constraints",
      description: "Lack of affordable tech and education in rural areas.",
    },
  ];

  const aiCapabilities = [
    "Predict rainfall, droughts, and ideal planting windows",
    "Analyze soil health through satellite data and sensors",
    "Detect pest infestations early using image recognition",
    "Optimize irrigation and fertilizer use for maximum yield",
  ];

  return (
    <div className="min-h-screen">
      {/* Header with Background */}
      <section className="relative py-24 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutBg})` }}
        />
        <div className="absolute inset-0 gradient-hero opacity-60" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
              About AgriNova ZW
            </h1>
            <p className="text-2xl text-primary-foreground drop-shadow-md">
              Building a bridge between traditional agriculture and modern technology
            </p>
          </div>
        </div>
      </section>

      {/* Our Why - with visible background */}
      <section className="py-20 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${aboutBg})` }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Card className="p-12 shadow-elegant backdrop-blur-sm bg-card/95">
              <h2 className="text-4xl font-bold mb-8 text-foreground">Our Why</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Zimbabwe's farmlands feed our nation — but droughts, pests, and economic pressure have made farming unpredictable. Our mission is to build a bridge between traditional agriculture and modern technology through Artificial Intelligence.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Challenges - Modernized */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Challenges We Face
            </h2>
            <div className="w-24 h-1 bg-destructive mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {challenges.map((challenge, index) => (
              <Card key={index} className="p-8 shadow-soft hover:shadow-glow transition-smooth group hover:-translate-y-2 duration-300">
                <div className="w-16 h-16 rounded-xl bg-destructive/10 flex items-center justify-center mb-6 group-hover:bg-destructive/20 transition-smooth">
                  <challenge.icon className="h-8 w-8 text-destructive" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{challenge.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{challenge.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The Role of AI - Enhanced */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                The Role of AI in Zimbabwean Agriculture
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Artificial Intelligence can transform how we approach farming
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {aiCapabilities.map((capability, index) => (
                <Card key={index} className="p-8 shadow-soft border-l-4 border-primary hover:shadow-glow transition-smooth group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-smooth">
                      <span className="text-primary font-bold text-lg">{index + 1}</span>
                    </div>
                    <p className="text-foreground text-lg leading-relaxed">{capability}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission - Enhanced */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="p-12 shadow-elegant hover:shadow-glow transition-smooth group">
              <div className="w-16 h-16 rounded-xl gradient-hero flex items-center justify-center mb-8 group-hover:scale-110 transition-smooth">
                <Eye className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-foreground">Our Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To make AI accessible to every farmer, in every language, and every community — from Mashonaland to Matabeleland.
              </p>
            </Card>

            <Card className="p-12 shadow-elegant hover:shadow-glow transition-smooth group">
              <div className="w-16 h-16 rounded-xl gradient-earth flex items-center justify-center mb-8 group-hover:scale-110 transition-smooth">
                <Target className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-foreground">Our Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Empowering Zimbabwe's agriculture with free, smart, and sustainable AI tools.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Partners Section - Enhanced */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Partners & Supporters</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We collaborate with government, universities, NGOs, and tech startups to bring AI to Zimbabwe's farms.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 shadow-soft hover:shadow-glow transition-smooth text-center group">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-smooth">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <p className="font-bold text-xl text-foreground mb-2">Government of Zimbabwe</p>
                <p className="text-muted-foreground">Ministry of Agriculture</p>
              </Card>
              <Card className="p-8 shadow-soft hover:shadow-glow transition-smooth text-center group">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-smooth">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <p className="font-bold text-xl text-foreground mb-2">University of Zimbabwe</p>
                <p className="text-muted-foreground">Research & Development</p>
              </Card>
              <Card className="p-8 shadow-soft hover:shadow-glow transition-smooth text-center group">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-smooth">
                  <Database className="h-8 w-8 text-primary" />
                </div>
                <p className="font-bold text-xl text-foreground mb-2">NGOs & Tech Startups</p>
                <p className="text-muted-foreground">Community Support</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
