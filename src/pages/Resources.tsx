import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Download, Database, Wrench } from "lucide-react";
import resourcesImg from "@/assets/resources-img.jpg";

const Resources = () => {
  const guides = [
    {
      title: "AI Basics for Farmers",
      description: "A beginner-friendly guide to understanding artificial intelligence in agriculture",
      level: "Beginner",
    },
    {
      title: "How to Use Satellite Data for Crop Planning",
      description: "Step-by-step tutorial on accessing and interpreting satellite imagery",
      level: "Intermediate",
    },
    {
      title: "Free Digital Tools for Small-Scale Farmers",
      description: "Comprehensive list of free apps, platforms, and AI tools",
      level: "All Levels",
    },
  ];

  const dataSources = [
    {
      name: "FAO Data Portal",
      description: "Food and Agriculture Organization's comprehensive agricultural statistics",
      url: "https://www.fao.org/faostat/",
    },
    {
      name: "World Bank Open Agriculture Data",
      description: "Global development data including agriculture, climate, and economics",
      url: "https://data.worldbank.org/",
    },
    {
      name: "NASA Earth Data",
      description: "Satellite imagery, climate data, and environmental monitoring",
      url: "https://earthdata.nasa.gov/",
    },
    {
      name: "OpenWeatherMap API",
      description: "Real-time weather data and forecasts for agricultural planning",
      url: "https://openweathermap.org/api",
    },
  ];

  const tools = [
    {
      name: "Hugging Face",
      description: "Free AI models for image recognition, text analysis, and predictions",
      category: "AI Models",
    },
    {
      name: "Google Earth Engine",
      description: "Planetary-scale satellite imagery analysis platform",
      category: "Satellite Analysis",
    },
    {
      name: "Chart.js",
      description: "Simple yet flexible JavaScript charting library for data visualization",
      category: "Data Visualization",
    },
    {
      name: "PlantVillage Dataset",
      description: "54,000+ images of healthy and diseased crop leaves for AI training",
      category: "Crop Health AI",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header with Background */}
      <section className="relative py-24 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${resourcesImg})` }}
        />
        <div className="absolute inset-0 gradient-hero opacity-60" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-16 h-16 rounded-xl bg-card flex items-center justify-center shadow-glow">
                <BookOpen className="h-9 w-9 text-primary" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
              Resources
            </h1>
            <p className="text-2xl text-primary-foreground drop-shadow-md">
              Learn, Explore, and Build with Free Tools and Knowledge
            </p>
          </div>
        </div>
      </section>

      {/* Intro Section with Image */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6 text-foreground">
                  Empowering Farmers with Knowledge
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                  Access comprehensive resources, datasets, and tools to transform your farming practices. Everything you need is free and open-source.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether you're a farmer, student, or developer — you can contribute to Zimbabwe's smart farming revolution with these resources.
                </p>
              </div>
              <div className="relative">
                <img 
                  src={resourcesImg} 
                  alt="Agricultural resources" 
                  className="rounded-2xl shadow-elegant"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center">
                <Download className="h-7 w-7 text-primary-foreground" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Educational Guides</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {guides.map((guide, index) => (
                <Card key={index} className="p-8 shadow-soft hover:shadow-glow transition-smooth group">
                  <div className="mb-6">
                    <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                      {guide.level}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                    {guide.title}
                  </h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">{guide.description}</p>
                  <Button variant="outline" className="w-full h-12">
                    <Download className="h-5 w-5 mr-2" />
                    Download PDF
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Data & APIs with Image */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-xl gradient-earth flex items-center justify-center">
                    <Database className="h-7 w-7 text-secondary-foreground" />
                  </div>
                  <h2 className="text-4xl font-bold text-foreground">Open Data & APIs</h2>
                </div>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Access real agricultural data from trusted international organizations to power your farming decisions.
                </p>
              </div>
              <div className="lg:col-span-2">
                <img 
                  src={resourcesImg} 
                  alt="Data resources" 
                  className="rounded-2xl shadow-soft w-full h-64 object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {dataSources.map((source, index) => (
                <Card key={index} className="p-8 shadow-soft hover:shadow-glow transition-smooth group">
                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                    {source.name}
                  </h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">{source.description}</p>
                  <Button variant="outline" className="w-full h-12" asChild>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      Visit Website →
                    </a>
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI & Tools */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center">
                <Wrench className="h-7 w-7 text-primary-foreground" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">AI & Tools Used</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {tools.map((tool, index) => (
                <Card key={index} className="p-8 shadow-soft hover:shadow-glow transition-smooth border-l-4 border-primary group">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-smooth">
                      {tool.name}
                    </h3>
                    <span className="px-3 py-1 bg-accent/30 text-accent-foreground text-sm rounded-full">
                      {tool.category}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{tool.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Message */}
      <section className="py-20 gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="p-16 shadow-elegant text-center">
              <BookOpen className="h-16 w-16 text-primary mx-auto mb-8" />
              <h2 className="text-4xl font-bold mb-8 text-foreground">
                Build Your Own Solutions
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-3xl mx-auto">
                All the tools and data you need to create AI-powered agricultural solutions are free and open-source. Whether you're a farmer, student, or developer — you can contribute to Zimbabwe's smart farming revolution.
              </p>
              <Button size="lg" className="h-14 text-lg">
                Get Started Today
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer Quote */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-2xl text-foreground font-semibold italic mb-4">
              "Together, we can grow a smarter Zimbabwe — one seed, one byte, one farm at a time."
            </p>
            <p className="text-xl text-primary font-bold">
              🌾 Smart Farming is Smart Economics.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
