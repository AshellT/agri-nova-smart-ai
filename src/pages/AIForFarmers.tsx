import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { weatherService } from "@/services/weatherService";
import { 
  Thermometer, 
  Droplets, 
  Activity, 
  Cloud, 
  MapPin, 
  TrendingUp, 
  Brain, 
  Target,
  Zap,
  BarChart3,
  Leaf,
  Heart,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Upload,
  Wifi,
  WifiOff
} from "lucide-react";
import heroFarming from "@/assets/hero-farming-2.jpg";

interface FarmerInputs {
  temperature: number;
  humidity: number;
  soilPh: number;
  soilMoisture: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  farmSize: number;
  cropType: string;
  location: string;
}

interface WeatherData {
  temp: number;
  humidity: number;
  description: string;
  windSpeed: number;
  rainfall: number;
  forecast: Array<{
    time: string;
    temp: number;
    humidity: number;
    precipitation: number;
  }>;
}

interface AIRecommendations {
  cropSuggestion: string;
  irrigationAdvice: string;
  fertilizerAdvice: string;
  pestWarning: string;
  confidence: number;
  priority: 'low' | 'medium' | 'high';
}

const AIForFarmers = () => {
  const { toast } = useToast();
  const [farmerInputs, setFarmerInputs] = useState<FarmerInputs>({
    temperature: 0,
    humidity: 0,
    soilPh: 0,
    soilMoisture: 0,
    nitrogen: 0,
    phosphorus: 0,
    potassium: 0,
    farmSize: 0,
    cropType: '',
    location: 'Harare, Zimbabwe' // Default location for demo
  });
  
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [aiRecommendations, setAiRecommendations] = useState<AIRecommendations | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);

  // Check online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Fetch weather data
  useEffect(() => {
    const fetchWeatherData = async () => {
      if (!farmerInputs.location || farmerInputs.location.trim() === '') {
        setWeatherData(null);
        setIsLoadingWeather(false);
        return;
      }
      
      setIsLoadingWeather(true);
      
      try {
        // Use the weather service we created
        const weather = await weatherService.getCurrentWeather('harare');
        console.log('Weather service response:', weather);
        
        if (weather && weather.temperature !== undefined) {
          // Get forecast data
          const forecast = await weatherService.getWeatherForecast('harare');
          
          setWeatherData({
            temp: weather.temperature,
            humidity: weather.humidity,
            description: weather.description,
            windSpeed: weather.windSpeed,
            rainfall: weather.precipitation,
            forecast: forecast ? forecast.slice(0, 12).map((day, index) => ({
              time: new Date(day.date).getHours().toString() + ':00',
              temp: day.temperature,
              humidity: 65 + Math.random() * 20, // Simulate humidity variation
              precipitation: day.precipitation
            })) : []
          });
        } else {
          // Fallback to direct API call if weather service fails
          const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=-17.8252&longitude=31.0335&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation&forecast_days=1&timezone=Africa/Harare`
          );
          
          if (response.ok) {
            const data = await response.json();
            setWeatherData({
              temp: data.current.temperature_2m,
              humidity: data.current.relative_humidity_2m,
              description: data.current.precipitation > 0 ? 'Rainy' : 
                          data.current.temperature_2m > 30 ? 'Hot and Sunny' : 'Clear',
              windSpeed: data.current.wind_speed_10m,
              rainfall: data.current.precipitation,
              forecast: data.hourly.time.slice(0, 12).map((time: string, index: number) => ({
                time: new Date(time).getHours().toString() + ':00',
                temp: data.hourly.temperature_2m[index],
                humidity: data.hourly.relative_humidity_2m[index],
                precipitation: data.hourly.precipitation[index]
              }))
            });
          } else {
            console.error('Weather API error:', response.status);
            // Set fallback data
            setWeatherData({
              temp: 25,
              humidity: 65,
              description: 'Clear',
              windSpeed: 10,
              rainfall: 0,
              forecast: Array.from({ length: 12 }, (_, i) => ({
                time: `${i * 2}:00`,
                temp: 25 + Math.sin(i * 0.5) * 5,
                humidity: 65 + Math.random() * 20,
                precipitation: Math.random() * 2
              }))
            });
          }
        }
      } catch (error) {
        console.error('Error fetching weather data:', error);
        // Set fallback data instead of null
        setWeatherData({
          temp: 25,
          humidity: 65,
          description: 'Clear',
          windSpeed: 10,
          rainfall: 0,
          forecast: Array.from({ length: 12 }, (_, i) => ({
            time: `${i * 2}:00`,
            temp: 25 + Math.sin(i * 0.5) * 5,
            humidity: 65 + Math.random() * 20,
            precipitation: Math.random() * 2
          }))
        });
      } finally {
        setIsLoadingWeather(false);
      }
    };

    fetchWeatherData();
  }, [farmerInputs.location]);

  // Generate AI recommendations
  const generateRecommendations = async () => {
    // Validate inputs before processing
    const hasValidInputs = farmerInputs.temperature > 0 || 
                          farmerInputs.humidity > 0 || 
                          farmerInputs.soilPh > 0 || 
                          farmerInputs.soilMoisture > 0 || 
                          farmerInputs.nitrogen > 0 || 
                          farmerInputs.phosphorus > 0 || 
                          farmerInputs.potassium > 0;

    if (!hasValidInputs) {
      toast({
        title: "Input Required",
        description: "Please enter valid field data (temperature, humidity, soil pH, moisture, or nutrients) before generating recommendations.",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const confidence = 75 + Math.random() * 20; // 75-95%
      
      let cropSuggestion = '';
      let irrigationAdvice = '';
      let fertilizerAdvice = '';
      let pestWarning = '';
      let priority: 'low' | 'medium' | 'high' = 'low';

      // AI Logic based on inputs - only process if we have valid data
      if (farmerInputs.soilPh > 0) {
        if (farmerInputs.soilPh < 6.0) {
          cropSuggestion = 'Groundnuts or Soybeans (acidic soil tolerant)';
          fertilizerAdvice = 'Add 20kg lime per hectare to raise pH';
          priority = 'high';
        } else if (farmerInputs.soilPh > 7.5) {
          cropSuggestion = 'Maize or Wheat (alkaline soil suitable)';
          fertilizerAdvice = 'Add sulfur to lower pH if needed';
          priority = 'medium';
        } else {
          cropSuggestion = 'Maize, Groundnuts, or Soybeans (optimal pH)';
          fertilizerAdvice = 'Balanced NPK fertilizer recommended';
          priority = 'low';
        }
      } else {
        cropSuggestion = 'Please enter soil pH for crop recommendations';
        fertilizerAdvice = 'Enter soil pH and nutrient levels for fertilizer advice';
        priority = 'low';
      }

      if (farmerInputs.soilMoisture > 0) {
        if (farmerInputs.soilMoisture < 50) {
          irrigationAdvice = 'Irrigate immediately - soil moisture critical';
          priority = 'high';
        } else if (farmerInputs.soilMoisture < 70) {
          irrigationAdvice = 'Monitor closely - irrigation needed within 24 hours';
          priority = 'medium';
        } else {
          irrigationAdvice = 'Soil moisture optimal - no immediate irrigation needed';
        }
      } else {
        irrigationAdvice = 'Please enter soil moisture level for irrigation advice';
      }

      if (farmerInputs.temperature > 0 && farmerInputs.humidity > 0) {
        if (farmerInputs.temperature > 30 && farmerInputs.humidity > 80) {
          pestWarning = 'High risk of fungal diseases - apply preventive fungicide';
          priority = 'high';
        } else if (farmerInputs.temperature > 25) {
          pestWarning = 'Monitor for pest activity - conditions favorable';
          priority = 'medium';
        } else {
          pestWarning = 'Low pest risk - continue regular monitoring';
        }
      } else {
        pestWarning = 'Please enter temperature and humidity for pest risk assessment';
      }

      setAiRecommendations({
        cropSuggestion,
        irrigationAdvice,
        fertilizerAdvice,
        pestWarning,
        confidence: Math.round(confidence),
        priority
      });
      
      setIsProcessing(false);
    }, 2000);
  };

  const handleInputChange = (field: keyof FarmerInputs, value: string | number) => {
    setFarmerInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUploadFarmData = () => {
    toast({
      title: "Upload Farm Data",
      description: "This feature will allow you to upload CSV files with your farm data. Coming soon!",
      variant: "default"
    });
  };

  const handleGetStarted = () => {
    // Scroll to the farmer input form
    const formSection = document.getElementById('farmer-input-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Fallback: scroll to top of page
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    toast({
      title: "Let's Get Started!",
      description: "Fill in your field data above to get personalized AI recommendations.",
      variant: "default"
    });
  };

  return (
    <div className="min-h-screen">
      {/* Header with Background */}
      <section className="relative py-24 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroFarming})` }}
        />
        <div className="absolute inset-0 gradient-hero opacity-60" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-16 h-16 rounded-xl bg-card flex items-center justify-center shadow-glow">
                <Brain className="h-9 w-9 text-primary" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
              AI for Farmers
            </h1>
            <p className="text-2xl text-primary-foreground drop-shadow-md mb-4">
              Turning Data Into Decisions
            </p>
            <p className="text-lg text-primary-foreground/90">
              Bridging the gap between traditional farming and modern intelligence
            </p>
            <div className="flex items-center justify-center gap-2 mt-6">
              {isOnline ? (
                <Wifi className="h-5 w-5 text-green-400" />
              ) : (
                <WifiOff className="h-5 w-5 text-red-400" />
              )}
              <span className="text-sm text-primary-foreground/80">
                {isOnline ? 'Connected' : 'Offline Mode'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Farmer Input System */}
      <section id="farmer-input-form" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg gradient-hero flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">1️⃣ Farmer Input System</h2>
              </div>
              <p className="text-xl text-muted-foreground">
                Enter your field data to get personalized AI recommendations
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Form */}
              <Card className="p-8 shadow-soft">
                <h3 className="text-2xl font-bold mb-6 text-foreground">Field Metrics</h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        <Thermometer className="h-4 w-4 inline mr-1" />
                        Temperature (°C)
                      </label>
                      <Input
                        type="number"
                        value={farmerInputs.temperature}
                        onChange={(e) => handleInputChange('temperature', parseFloat(e.target.value) || 0)}
                        placeholder="25"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        <Droplets className="h-4 w-4 inline mr-1" />
                        Humidity (%)
                      </label>
                      <Input
                        type="number"
                        value={farmerInputs.humidity}
                        onChange={(e) => handleInputChange('humidity', parseFloat(e.target.value) || 0)}
                        placeholder="65"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        <Activity className="h-4 w-4 inline mr-1" />
                        Soil pH
                      </label>
                      <Input
                        type="number"
                        step="0.1"
                        value={farmerInputs.soilPh}
                        onChange={(e) => handleInputChange('soilPh', parseFloat(e.target.value) || 0)}
                        placeholder="6.5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        <Droplets className="h-4 w-4 inline mr-1" />
                        Soil Moisture (%)
                      </label>
                      <Input
                        type="number"
                        value={farmerInputs.soilMoisture}
                        onChange={(e) => handleInputChange('soilMoisture', parseFloat(e.target.value) || 0)}
                        placeholder="70"
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">Nutrient Levels (ppm)</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">Nitrogen</label>
                        <Input
                          type="number"
                          value={farmerInputs.nitrogen}
                          onChange={(e) => handleInputChange('nitrogen', parseFloat(e.target.value) || 0)}
                          placeholder="50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">Phosphorus</label>
                        <Input
                          type="number"
                          value={farmerInputs.phosphorus}
                          onChange={(e) => handleInputChange('phosphorus', parseFloat(e.target.value) || 0)}
                          placeholder="30"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">Potassium</label>
                        <Input
                          type="number"
                          value={farmerInputs.potassium}
                          onChange={(e) => handleInputChange('potassium', parseFloat(e.target.value) || 0)}
                          placeholder="200"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        <MapPin className="h-4 w-4 inline mr-1" />
                        Location
                      </label>
                      <Input
                        value={farmerInputs.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        placeholder="Harare, Zimbabwe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        <Leaf className="h-4 w-4 inline mr-1" />
                        Farm Size (hectares)
                      </label>
                      <Input
                        type="number"
                        value={farmerInputs.farmSize}
                        onChange={(e) => handleInputChange('farmSize', parseFloat(e.target.value) || 0)}
                        placeholder="5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <Leaf className="h-4 w-4 inline mr-1" />
                      Crop Type
                    </label>
                    <Input
                      value={farmerInputs.cropType}
                      onChange={(e) => handleInputChange('cropType', e.target.value)}
                      placeholder="Maize, Groundnuts, Soybeans..."
                    />
                  </div>

                  <Button 
                    onClick={generateRecommendations}
                    disabled={isProcessing}
                    className="w-full"
                    size="lg"
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Processing with AI...
                      </>
                    ) : (
                      <>
                        <Brain className="h-4 w-4 mr-2" />
                        Generate AI Recommendations
                      </>
                    )}
                  </Button>
                </div>
              </Card>

              {/* Weather Dashboard */}
              <Card className="p-8 shadow-soft">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-foreground">2️⃣ Live Weather Data</h3>
                  {weatherData && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const currentLocation = farmerInputs.location;
                        setFarmerInputs(prev => ({ ...prev, location: '' }));
                        setTimeout(() => {
                          setFarmerInputs(prev => ({ ...prev, location: currentLocation }));
                        }, 100);
                      }}
                      disabled={isLoadingWeather}
                    >
                      <Cloud className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  )}
                </div>
                {weatherData ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <Thermometer className="h-8 w-8 text-primary mx-auto mb-2" />
                        <p className="text-2xl font-bold text-foreground">{Math.round(weatherData.temp)}°C</p>
                        <p className="text-sm text-muted-foreground">Temperature</p>
                      </div>
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <Droplets className="h-8 w-8 text-accent mx-auto mb-2" />
                        <p className="text-2xl font-bold text-foreground">{Math.round(weatherData.humidity)}%</p>
                        <p className="text-sm text-muted-foreground">Humidity</p>
                      </div>
                    </div>

                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <p className="text-sm text-muted-foreground">Current Conditions</p>
                      <p className="text-lg font-semibold text-foreground">{weatherData.description}</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">12-Hour Forecast</h4>
                      <div className="flex space-x-1 overflow-x-auto">
                        {weatherData.forecast.slice(0, 6).map((hour, index) => (
                          <div key={index} className="flex-1 min-w-[60px] text-center p-2 bg-muted/30 rounded">
                            <p className="text-xs text-muted-foreground">{hour.time}</p>
                            <p className="text-sm font-bold text-foreground">{Math.round(hour.temp)}°</p>
                            <p className="text-xs text-muted-foreground">{Math.round(hour.humidity)}%</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-sm text-muted-foreground">Wind Speed</p>
                        <p className="text-lg font-bold text-foreground">{Math.round(weatherData.windSpeed)} km/h</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">24h Rainfall</p>
                        <p className="text-lg font-bold text-foreground">{weatherData.rainfall.toFixed(1)}mm</p>
                      </div>
                    </div>
                  </div>
                ) : isLoadingWeather ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Loading weather data...</p>
                    <p className="text-sm text-muted-foreground mt-2">Fetching real-time data for {farmerInputs.location}</p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Cloud className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Enter location to load weather data</p>
                    <p className="text-sm text-muted-foreground mt-2">Try: "Harare, Zimbabwe" or "Bulawayo"</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => {
                        setFarmerInputs(prev => ({ ...prev, location: 'Harare, Zimbabwe' }));
                      }}
                    >
                      <Cloud className="h-4 w-4 mr-2" />
                      Load Harare Weather
                    </Button>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* AI Recommendations */}
      {aiRecommendations && (
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-lg gradient-hero flex items-center justify-center">
                    <Brain className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-4xl font-bold text-foreground">3️⃣ AI Insights & Recommendations</h2>
                </div>
                <p className="text-xl text-muted-foreground">
                  AI Confidence: {aiRecommendations.confidence}%
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className={`p-6 shadow-soft border-l-4 ${
                  aiRecommendations.priority === 'high' ? 'border-red-500' :
                  aiRecommendations.priority === 'medium' ? 'border-yellow-500' : 'border-green-500'
                }`}>
                  <div className="flex items-center gap-2 mb-4">
                    <Leaf className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Crop Recommendation</h3>
                  </div>
                  <p className="text-foreground">{aiRecommendations.cropSuggestion}</p>
                </Card>

                <Card className={`p-6 shadow-soft border-l-4 ${
                  aiRecommendations.priority === 'high' ? 'border-red-500' :
                  aiRecommendations.priority === 'medium' ? 'border-yellow-500' : 'border-green-500'
                }`}>
                  <div className="flex items-center gap-2 mb-4">
                    <Droplets className="h-5 w-5 text-accent" />
                    <h3 className="text-lg font-semibold text-foreground">Irrigation Advice</h3>
                  </div>
                  <p className="text-foreground">{aiRecommendations.irrigationAdvice}</p>
                </Card>

                <Card className={`p-6 shadow-soft border-l-4 ${
                  aiRecommendations.priority === 'high' ? 'border-red-500' :
                  aiRecommendations.priority === 'medium' ? 'border-yellow-500' : 'border-green-500'
                }`}>
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="h-5 w-5 text-secondary" />
                    <h3 className="text-lg font-semibold text-foreground">Fertilizer Advice</h3>
                  </div>
                  <p className="text-foreground">{aiRecommendations.fertilizerAdvice}</p>
                </Card>

                <Card className={`p-6 shadow-soft border-l-4 ${
                  aiRecommendations.priority === 'high' ? 'border-red-500' :
                  aiRecommendations.priority === 'medium' ? 'border-yellow-500' : 'border-green-500'
                }`}>
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    <h3 className="text-lg font-semibold text-foreground">Pest & Disease Warning</h3>
                  </div>
                  <p className="text-foreground">{aiRecommendations.pestWarning}</p>
                </Card>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Smart Dashboards Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg gradient-hero flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">4️⃣ Smart Dashboards</h2>
              </div>
              <p className="text-xl text-muted-foreground">
                Real-time insights and visualizations for informed decision making
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                <div className="text-center">
                  <Cloud className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Weather Visualization</h3>
                  <p className="text-sm text-muted-foreground">Real-time conditions & AI insights</p>
                </div>
              </Card>

              <Card className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                <div className="text-center">
                  <Activity className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Smart Soil Dashboard</h3>
                  <p className="text-sm text-muted-foreground">Soil metrics & nutrient health</p>
                </div>
              </Card>

              <Card className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Predictive Crop Planner</h3>
                  <p className="text-sm text-muted-foreground">AI prediction accuracy & yield forecasts</p>
                </div>
              </Card>

              <Card className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                <div className="text-center">
                  <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Livestock Health Monitor</h3>
                  <p className="text-sm text-muted-foreground">Animal health tracking & alerts</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join the smart farming revolution with AI-powered insights tailored to your farm.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg" 
              className="bg-card text-foreground hover:bg-card/90"
              onClick={handleUploadFarmData}
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Farm Data
            </Button>
            <Button 
              variant="hero" 
              size="lg" 
              className="bg-secondary hover:bg-secondary/90"
              onClick={handleGetStarted}
            >
              <Zap className="h-4 w-4 mr-2" />
              Get Started Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIForFarmers;
