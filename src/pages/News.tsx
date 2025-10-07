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
  const [showAllFeatured, setShowAllFeatured] = useState(false);
  const [savedArticles, setSavedArticles] = useState<number[]>([]);

  const newsArticles = [
    {
      id: 1,
      title: "Harare Startup Builds Solar-Powered Irrigation AI System",
      date: "March 15, 2024",
      category: "Innovation",
      excerpt: "Local tech startup launches affordable AI-driven irrigation system powered entirely by solar energy, bringing smart farming to off-grid communities.",
      content: "A groundbreaking solar-powered irrigation system has been developed by a Harare-based startup, revolutionizing how farmers in off-grid areas manage their crops. The innovative technology represents a significant leap forward in sustainable agriculture for developing nations.\n\n**Technical Innovation**\nThe system employs advanced AI algorithms that analyze real-time data from soil moisture sensors, weather stations, and satellite imagery to optimize water usage. This intelligent approach reduces water consumption by an impressive 60% while simultaneously increasing crop yields by 35%. The AI component continuously learns from local weather patterns, soil conditions, and crop growth stages to provide personalized irrigation schedules tailored to each farmer's specific needs.\n\n**Impact on Smallholder Farmers**\nThis technology is particularly transformative for smallholder farmers who previously relied on manual irrigation methods. Many of these farmers face challenges accessing reliable electricity and water sources, making traditional irrigation systems impractical. The solar-powered solution eliminates the need for grid electricity, making it perfect for remote rural areas.\n\n**Deployment and Accessibility**\nThe startup has successfully deployed 50 systems across rural Zimbabwe, with each system costing approximately $200 - making it highly accessible to local farming communities. The affordable pricing model includes installation, training, and ongoing support, ensuring farmers can effectively utilize the technology.\n\n**Future Expansion**\nWith proven success in Zimbabwe, the startup has ambitious plans to expand to neighboring countries including Zambia, Malawi, and Mozambique. The technology has already attracted interest from international development organizations and agricultural cooperatives across Southern Africa.\n\n**Environmental Benefits**\nBeyond economic benefits, the system contributes significantly to environmental sustainability by reducing water waste and promoting efficient resource utilization. The solar-powered design also reduces carbon emissions compared to diesel-powered irrigation systems.\n\n**Training and Support**\nThe startup provides comprehensive training programs for farmers, teaching them how to operate and maintain the systems. This includes basic troubleshooting, data interpretation, and optimization techniques to maximize crop yields.",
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
      content: "The Zimbabwean government has launched a comprehensive $5 million grant program aimed at supporting farmers in adopting climate-resilient agricultural practices. This landmark initiative represents the largest single investment in agricultural technology in the country's history.\n\n**Program Overview**\nThe initiative focuses on promoting AI-based crop management systems, precision agriculture technologies, and sustainable farming methods. The program is designed to help farmers adapt to changing climate conditions while improving productivity and food security across the nation.\n\n**Funding Structure**\nEligible farmers can receive up to $2,000 in funding to purchase smart sensors, weather monitoring equipment, and AI-powered decision support tools. The funding is structured as a 70% grant with 30% farmer contribution, ensuring commitment while maintaining accessibility. Additional support includes interest-free loans for larger equipment purchases.\n\n**Technology Focus Areas**\nThe program specifically targets:\n- Smart irrigation systems with soil moisture sensors\n- Weather monitoring stations and forecasting tools\n- AI-powered pest and disease detection systems\n- Precision fertilizer application equipment\n- Mobile apps for farm management and market access\n\n**Training and Education**\nThe program includes comprehensive training workshops on climate-smart agriculture and digital farming techniques. These workshops are conducted in local languages (Shona, Ndebele, and English) and cover topics from basic digital literacy to advanced AI system operation.\n\n**Eligibility and Priority Groups**\nApplications are open to all registered farmers, with priority given to women and youth-led farming initiatives. Special consideration is given to farmers in drought-prone areas and those practicing organic agriculture. The program aims to ensure equitable distribution across all provinces.\n\n**Expected Impact**\nThe grants are expected to benefit over 10,000 farmers across the country, potentially increasing agricultural productivity by 25% and reducing water usage by 40% in participating farms. The program also includes a monitoring and evaluation component to track progress and ensure effective implementation.\n\n**Application Process**\nFarmers can apply through local agricultural extension offices or online through the Ministry of Agriculture's digital platform. The application process includes a simple assessment of current farming practices and technology needs, with support provided for those unfamiliar with digital applications.",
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
      content: "A pan-African initiative is bringing free AI literacy workshops to rural farming communities across Southern Africa. The program, led by African AI Labs, represents a groundbreaking effort to democratize access to artificial intelligence technology in agriculture.\n\n**Program Mission**\nThe initiative aims to bridge the digital divide by teaching farmers how to use AI-powered agricultural tools and mobile applications. This comprehensive approach goes beyond simple technology adoption, focusing on building digital literacy and confidence among rural communities.\n\n**Current Impact**\nOver 2,000 farmers have already participated in the workshops across Zimbabwe, Zambia, and Malawi. Participants learn about soil analysis apps, weather prediction tools, crop disease identification systems, and market price forecasting applications. The program has shown remarkable success, with 85% of participants reporting improved crop yields within six months.\n\n**Multilingual Approach**\nThe training is conducted in local languages including Shona, Ndebele, and Chichewa, ensuring cultural relevance and accessibility. Materials are developed with input from local agricultural experts and translated by native speakers to maintain accuracy and cultural sensitivity.\n\n**Comprehensive Curriculum**\nThe workshops cover:\n- Introduction to AI and machine learning concepts\n- Smartphone operation and app installation\n- Soil testing and analysis using mobile apps\n- Weather monitoring and prediction tools\n- Pest and disease identification systems\n- Market price tracking and selling strategies\n- Basic data interpretation and decision-making\n\n**Certification and Support**\nParticipants receive certificates upon completion and ongoing support through a dedicated helpline available in multiple languages. The program also provides follow-up sessions and refresher courses to ensure continued success.\n\n**Funding and Expansion**\nThe initiative is funded by international development organizations including the World Bank, USAID, and various European development agencies. Plans are in place to expand to 15 African countries by 2025, potentially reaching over 50,000 farmers across the continent.\n\n**Success Stories**\nEarly participants have reported significant improvements in farming practices, including better pest management, optimized planting schedules, and increased market access. Many have become local trainers, spreading knowledge within their communities.\n\n**Future Vision**\nThe program aims to create a network of AI-literate farmers who can share knowledge and support each other, ultimately building a more resilient and productive agricultural sector across Africa.",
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
      content: "Researchers at the University of Zimbabwe have developed a machine learning model that predicts maize harvest yields with 92% accuracy, representing a breakthrough in agricultural forecasting technology for the region.\n\n**Research Methodology**\nThe AI system analyzes historical weather data, soil conditions, and planting patterns to optimize crop schedules and maximize yields. The research team used satellite imagery and ground sensors to collect comprehensive data from 500 farms across the country, creating one of the most extensive agricultural datasets in Southern Africa.\n\n**Key Findings**\nDespite initial drought concerns, the model predicted a 15% increase in maize production for the 2024 season. This prediction proved accurate when compared to actual harvest data, demonstrating the model's reliability and practical value for farmers.\n\n**Technology Components**\nThe system integrates multiple data sources:\n- Satellite imagery for crop monitoring and growth assessment\n- Weather station data for precipitation and temperature analysis\n- Soil sensors for moisture and nutrient level monitoring\n- Historical yield data from participating farms\n- Market price information for economic optimization\n\n**AI Recommendations**\nThe technology provides farmers with:\n- Optimal planting dates based on weather forecasts\n- Fertilizer application timing and quantities\n- Irrigation schedules tailored to soil conditions\n- Pest and disease risk assessments\n- Harvest timing recommendations for maximum yield and quality\n\n**Mobile Application**\nThe technology is being made available to farmers through a mobile app that provides personalized farming advice based on their specific location and conditions. The app works offline in areas with limited internet connectivity and includes features for data input and result interpretation.\n\n**Impact and Adoption**\nOver 1,000 farmers have already adopted the technology, reporting average yield increases of 20% and reduced input costs of 15%. The system has been particularly effective in helping farmers adapt to changing climate conditions and optimize resource usage.\n\n**Future Development**\nThe research team plans to expand the model to include other crops such as sorghum, groundnuts, and cotton. They are also working on integrating real-time weather updates and developing predictive models for pest and disease outbreaks.\n\n**Collaboration and Support**\nThe project is supported by the Zimbabwean government, international development organizations, and local agricultural cooperatives. Training programs are being conducted to help farmers effectively use the technology and interpret the recommendations.",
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
      content: "A new mobile application has successfully connected over 10,000 farmers across Zimbabwe to AI-powered weather prediction services, revolutionizing how agricultural communities access and utilize weather information.\n\n**App Features and Accessibility**\nThe app, available in Shona and Ndebele, provides real-time weather forecasts, crop disease alerts, and farming recommendations. The technology is free to use and works on basic smartphones, making it accessible to farmers in remote areas with limited resources.\n\n**Advanced AI Technology**\nThe AI system processes data from 200 weather stations across the country to deliver hyperlocal weather predictions. The system uses machine learning algorithms to analyze historical weather patterns, current conditions, and satellite data to provide accurate forecasts up to 7 days in advance.\n\n**Real-Time Alerts and Notifications**\nFarmers receive push notifications about:\n- Rainfall predictions and intensity levels\n- Temperature changes and frost warnings\n- Potential pest outbreaks and disease risks\n- Optimal planting and harvesting windows\n- Market price updates and selling opportunities\n\n**Community Features**\nThe app includes a community feature where farmers can:\n- Share experiences and farming techniques\n- Ask questions and get expert advice\n- Report local conditions and observations\n- Connect with nearby farmers for collaboration\n- Access a knowledge base of farming best practices\n\n**Economic Impact**\nSince its launch, the app has helped farmers avoid crop losses worth over $2 million by providing timely weather warnings. Farmers report average yield increases of 18% and reduced input costs of 12% through better planning and resource management.\n\n**Data Collection and Research**\nThe app also serves as a valuable data collection tool, gathering information about local farming practices, crop performance, and weather impacts. This data is used to improve the AI algorithms and provide more accurate predictions.\n\n**Partnerships and Support**\nThe app is supported by the Zimbabwe Meteorological Services, agricultural extension services, and local farming cooperatives. Regular updates and improvements are made based on user feedback and changing agricultural needs.\n\n**Future Enhancements**\nPlanned updates include integration with soil testing services, market price forecasting, and expanded language support for other local languages. The app is also being adapted for use in neighboring countries.",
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
      content: "AI-powered drones are revolutionizing pest detection in Zimbabwean agriculture, with pilot programs showing a 40% reduction in crop losses and transforming how farmers manage pest control.\n\n**Advanced Detection Technology**\nThe drones use multispectral imaging and machine learning algorithms to identify pest infestations before they become visible to the human eye. This early detection capability allows farmers to take preventive action before pests cause significant damage, saving both crops and resources.\n\n**Efficiency and Coverage**\nEach drone can scan 100 hectares in just 30 minutes, providing detailed maps of affected areas with GPS coordinates and severity levels. This rapid assessment capability is particularly valuable for large-scale farming operations and enables quick response to pest outbreaks.\n\n**Comprehensive Pest Detection**\nThe technology can detect over 50 different pest species and diseases, including:\n- Fall armyworm (major threat to maize crops)\n- Aphids and whiteflies\n- Fungal diseases like rust and blight\n- Bacterial infections\n- Nutrient deficiencies\n- Water stress indicators\n\n**Detailed Reporting System**\nFarmers receive comprehensive reports including:\n- High-resolution maps showing affected areas\n- Specific pest identification and severity levels\n- Treatment recommendations with application rates\n- Cost estimates for different treatment options\n- Timeline for treatment application\n- Follow-up monitoring schedules\n\n**Service Packages and Accessibility**\nThe service is available on a subscription basis with flexible packages:\n- Small farms (under 50 hectares): $50 per month\n- Medium farms (50-200 hectares): $100 per month\n- Large farms (over 200 hectares): $200 per month\n- Custom packages for cooperatives and large operations\n\n**Professional Operation**\nThe drones are operated by trained technicians with agricultural expertise and can be deployed within 24 hours of a request. The service includes data analysis, report generation, and consultation on treatment strategies.\n\n**Integration with Other Technologies**\nThe drone service integrates with mobile apps and farm management systems, allowing farmers to track pest trends over time and make data-driven decisions about crop protection strategies.\n\n**Environmental Benefits**\nBy enabling targeted pesticide application, the technology reduces overall chemical usage by an estimated 30%, benefiting both the environment and farm economics. This precision approach also helps prevent pesticide resistance in pest populations.\n\n**Training and Support**\nThe service includes training for farmers on interpreting drone reports and implementing recommended treatments. Ongoing support is provided through mobile apps and helpline services.\n\n**Future Expansion**\nPlans are underway to expand the service to other crops and regions, with potential integration of automated treatment application systems and real-time monitoring capabilities.",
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

  const featuredArticles = newsArticles.filter(article => article.featured);
  const displayedFeatured = showAllFeatured ? featuredArticles : featuredArticles.slice(0, 2);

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

  const handleShareArticle = async (article: any) => {
    const shareData = {
      title: article.title,
      text: article.excerpt,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback for browsers that don't support Web Share API
        await navigator.clipboard.writeText(`${article.title}\n\n${article.excerpt}\n\nRead more: ${window.location.href}`);
        alert('Article link copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing article:', error);
      // Fallback to copying to clipboard
      try {
        await navigator.clipboard.writeText(`${article.title}\n\n${article.excerpt}\n\nRead more: ${window.location.href}`);
        alert('Article link copied to clipboard!');
      } catch (clipboardError) {
        console.error('Error copying to clipboard:', clipboardError);
        alert('Unable to share article. Please copy the URL manually.');
      }
    }
  };

  const handleSaveArticle = (articleId: number) => {
    setSavedArticles(prev => {
      if (prev.includes(articleId)) {
        return prev.filter(id => id !== articleId);
      } else {
        return [...prev, articleId];
      }
    });
  };

  const isArticleSaved = (articleId: number) => savedArticles.includes(articleId);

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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Card
                  key={article.id}
                  className="overflow-hidden shadow-soft hover:shadow-glow transition-smooth group h-[500px] flex flex-col"
                >
                  {/* Article Image */}
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 z-10">
                      <Badge className={`${getCategoryColor(article.category)} border-0 shadow-lg`}>
                        {article.category}
                      </Badge>
                    </div>
                    {article.featured && (
                      <div className="absolute top-4 right-4 z-10">
                        <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                          <Sparkles className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    {/* Article Meta */}
                    <div className="flex items-center justify-between mb-3">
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
                    <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-smooth line-clamp-2">
                      {article.title}
                    </h3>

                    {/* Article Excerpt */}
                    <p className="text-muted-foreground mb-3 leading-relaxed line-clamp-2 flex-1">
                      {article.excerpt}
                    </p>

                    {/* Article Tags */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {article.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Article Stats */}
                    <div className="flex items-center justify-between mb-3 pt-2 border-t border-border">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          <span className="text-xs">{article.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span className="text-xs">{article.views.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Read More Button with Modal */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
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
                          <Button 
                            className="flex-1"
                            onClick={() => handleShareArticle(article)}
                          >
                            <Share2 className="h-4 w-4 mr-2" />
                            Share Article
                          </Button>
                          <Button 
                            variant="outline"
                            onClick={() => handleSaveArticle(article.id)}
                            className={isArticleSaved(article.id) ? "bg-green-100 text-green-800 border-green-300" : ""}
                          >
                            {isArticleSaved(article.id) ? "Saved ✓" : "Save for Later"}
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {displayedFeatured.map((article) => (
                <Card key={article.id} className="overflow-hidden shadow-soft hover:shadow-glow transition-smooth group h-[400px] flex flex-col">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 z-10">
                      <Badge className="bg-yellow-500 text-white border-0 shadow-lg">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className={`${getCategoryColor(article.category)} border-0 shadow-lg`}>
                        {article.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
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
                        <span>{article.views.toLocaleString()}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3 flex-1">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex flex-wrap gap-1">
                        {article.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="group/btn" onClick={() => setSelectedArticle(article)}>
                            Read Full Story
                            <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-smooth" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <div className="flex items-center gap-2 mb-4">
                              <Badge className="bg-yellow-500 text-white border-0">
                                <Sparkles className="h-3 w-3 mr-1" />
                                Featured
                              </Badge>
                              <Badge className={`${getCategoryColor(article.category)} border-0`}>
                                {article.category}
                              </Badge>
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
                          
                          <div className="aspect-video relative overflow-hidden rounded-lg mb-6">
                            <img 
                              src={article.image} 
                              alt={article.title}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="prose prose-lg max-w-none">
                            <p className="text-muted-foreground leading-relaxed mb-6">
                              {article.content}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-6">
                            {article.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-sm">
                                #{tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center gap-4 pt-6 border-t border-border">
                            <Button 
                              className="flex-1"
                              onClick={() => handleShareArticle(article)}
                            >
                              <Share2 className="h-4 w-4 mr-2" />
                              Share Article
                            </Button>
                            <Button 
                              variant="outline"
                              onClick={() => handleSaveArticle(article.id)}
                              className={isArticleSaved(article.id) ? "bg-green-100 text-green-800 border-green-300" : ""}
                            >
                              {isArticleSaved(article.id) ? "Saved ✓" : "Save for Later"}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* View More Button */}
            {featuredArticles.length > 2 && (
              <div className="text-center mt-8">
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => setShowAllFeatured(!showAllFeatured)}
                  className="group"
                >
                  {showAllFeatured ? 'Show Less' : `View All ${featuredArticles.length} Featured Articles`}
                  <ArrowRight className={`h-4 w-4 ml-2 transition-transform ${showAllFeatured ? 'rotate-180' : ''}`} />
                </Button>
              </div>
            )}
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.slice(1).map((category) => {
                const categoryArticles = newsArticles.filter(article => article.category === category);
                const categoryColor = getCategoryColor(category);
                
                return (
                  <Card key={category} className="p-6 shadow-soft hover:shadow-glow transition-smooth group cursor-pointer h-[300px] flex flex-col"
                        onClick={() => setSelectedCategory(category)}>
                    <div className="text-center flex flex-col flex-1">
                      <div className={`w-16 h-16 rounded-2xl ${categoryColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-smooth`}>
                        <BookOpen className="h-8 w-8" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{category}</h3>
                      <p className="text-muted-foreground mb-4">
                        {categoryArticles.length} {categoryArticles.length === 1 ? 'article' : 'articles'}
                      </p>
                      <div className="space-y-2 flex-1">
                        {categoryArticles.slice(0, 3).map((article, index) => (
                          <div key={index} className="text-sm text-muted-foreground text-left">
                            • {article.title.length > 50 ? article.title.substring(0, 50) + '...' : article.title}
                          </div>
                        ))}
                      </div>
                      <Button 
                        variant="outline" 
                        className="mt-4 w-full group/btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCategory(category);
                        }}
                      >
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
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center shadow-glow">
                  <Clock className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">Latest Updates Timeline</h2>
              </div>
              <p className="text-xl text-muted-foreground">
                Stay up-to-date with the most recent developments in agricultural technology.
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20"></div>
              
              <div className="space-y-8">
                {newsArticles.slice(0, 5).map((article, index) => (
                  <Card key={article.id} className="p-6 shadow-soft hover:shadow-glow transition-smooth group relative">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 relative z-10">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center shadow-glow">
                          <span className="text-primary-foreground font-bold text-lg">{index + 1}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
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
                        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-smooth line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">{article.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{article.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{article.readTime}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              <span>{article.views.toLocaleString()}</span>
                            </div>
                          </div>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="group/btn"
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
                              
                              <div className="aspect-video relative overflow-hidden rounded-lg mb-6">
                                <img 
                                  src={article.image} 
                                  alt={article.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              <div className="prose prose-lg max-w-none">
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                  {article.content}
                                </p>
                              </div>

                              <div className="flex flex-wrap gap-2 mb-6">
                                {article.tags.map((tag) => (
                                  <Badge key={tag} variant="outline" className="text-sm">
                                    #{tag}
                                  </Badge>
                                ))}
                              </div>

                              <div className="flex items-center gap-4 pt-6 border-t border-border">
                                <Button 
                                  className="flex-1"
                                  onClick={() => handleShareArticle(article)}
                                >
                                  <Share2 className="h-4 w-4 mr-2" />
                                  Share Article
                                </Button>
                                <Button 
                                  variant="outline"
                                  onClick={() => handleSaveArticle(article.id)}
                                  className={isArticleSaved(article.id) ? "bg-green-100 text-green-800 border-green-300" : ""}
                                >
                                  {isArticleSaved(article.id) ? "Saved ✓" : "Save for Later"}
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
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
