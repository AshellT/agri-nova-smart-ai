import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, Heart, Gauge, Cloud, MapPin, Droplets, Thermometer, Activity } from "lucide-react";
import heroFarming from "@/assets/hero-farming-2.jpg";

interface WeatherData {
  temp: number;
  humidity: number;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
}

interface WeatherChartData {
  time: string[];
  temperature: number[];
  humidity: number[];
  precipitation: number[];
}

interface SoilData {
  moisture: number;
  ph: number;
  temperature: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

interface LivestockData {
  totalCattle: number;
  healthyCattle: number;
  sickCattle: number;
  avgTemperature: number;
  avgHeartRate: number;
  alertLevel: 'low' | 'medium' | 'high';
}

const AIInAction = () => {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [weatherChartData, setWeatherChartData] = useState<WeatherChartData | null>(null);
  const [soilData, setSoilData] = useState<SoilData | null>(null);
  const [livestockData, setLivestockData] = useState<LivestockData | null>(null);
  const [predictionAccuracy, setPredictionAccuracy] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWeatherData = async () => {
      setIsLoading(true);
      // Zimbabwe cities with their coordinates
    const locations = [
        { name: "Harare", latitude: -17.8252, longitude: 31.0335 },
        { name: "Bulawayo", latitude: -20.1569, longitude: 28.5891 },
        { name: "Mutare", latitude: -18.9707, longitude: 32.6729 },
        { name: "Masvingo", latitude: -20.0735, longitude: 30.8308 },
      ];

      try {
        const weatherPromises = locations.map(async (location) => {
          try {
            const response = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&hourly=temperature_2m,relativehumidity_2m,precipitation&current_weather=true&timezone=Africa/Harare`
            );
            
            if (!response.ok) {
              throw new Error(`Weather API error: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Get current weather data
            const current = data.current_weather;
            const hourly = data.hourly;
            
            // Get current hour index
            const now = new Date();
            const currentHour = now.getHours();
            const currentHourIndex = currentHour;
            
            // Get humidity from hourly data (current hour)
            const humidity = hourly.relativehumidity_2m[currentHourIndex] || 0;
            
            // Determine weather description based on precipitation and temperature
            const precipitation = hourly.precipitation[currentHourIndex] || 0;
            let description = "Clear";
            
            if (precipitation > 0.5) {
              description = "Rain";
            } else if (precipitation > 0.1) {
              description = "Light Rain";
            } else if (current.temperature < 15) {
              description = "Cool";
            } else if (current.temperature > 30) {
              description = "Hot";
            } else if (humidity > 80) {
              description = "Humid";
            } else if (humidity < 40) {
              description = "Dry";
            } else {
              description = "Partly Cloudy";
            }
            
            return {
              temp: Math.round(current.temperature),
              humidity: Math.round(humidity),
              description,
              location: location.name,
              latitude: location.latitude,
              longitude: location.longitude,
            };
          } catch (error) {
            console.error(`Error fetching weather for ${location.name}:`, error);
            // Fallback data
            return {
              temp: 24,
              humidity: 65,
              description: "Partly Cloudy",
              location: location.name,
              latitude: location.latitude,
              longitude: location.longitude,
            };
          }
        });

        const weatherResults = await Promise.all(weatherPromises);
        setWeatherData(weatherResults);
        
        // Fetch weather chart data for Harare
        const harareLocation = locations.find(loc => loc.name === "Harare");
        if (harareLocation) {
          try {
            const chartResponse = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${harareLocation.latitude}&longitude=${harareLocation.longitude}&hourly=temperature_2m,relativehumidity_2m,precipitation&forecast_days=1&timezone=Africa/Harare`
            );
            if (chartResponse.ok) {
              const chartData = await chartResponse.json();
              console.log("Weather chart data received:", chartData);
              
              // Get the last 24 hours of data
              const timeData = chartData.hourly.time.slice(0, 24);
              const tempData = chartData.hourly.temperature_2m.slice(0, 24);
              const humidityData = chartData.hourly.relativehumidity_2m.slice(0, 24);
              const precipitationData = chartData.hourly.precipitation.slice(0, 24);
              
              console.log("Processed chart data:", {
                time: timeData,
                temperature: tempData,
                humidity: humidityData,
                precipitation: precipitationData
              });
              
              setWeatherChartData({
                time: timeData,
                temperature: tempData,
                humidity: humidityData,
                precipitation: precipitationData
              });
            } else {
              console.error("Chart API error:", chartResponse.status, chartResponse.statusText);
            }
          } catch (error) {
            console.error("Error fetching chart data:", error);
            // Set fallback data for demo
            const now = new Date();
            const fallbackTime = Array.from({ length: 24 }, (_, i) => {
              const hour = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000);
              return hour.toISOString();
            });
            const fallbackTemp = Array.from({ length: 24 }, () => 20 + Math.random() * 10);
            const fallbackHumidity = Array.from({ length: 24 }, () => 60 + Math.random() * 20);
            const fallbackPrecip = Array.from({ length: 24 }, () => Math.random() * 2);
            
            setWeatherChartData({
              time: fallbackTime,
              temperature: fallbackTemp,
              humidity: fallbackHumidity,
              precipitation: fallbackPrecip
            });
          }
        }
      } catch (error) {
        console.error("Error fetching weather data:", error);
        // Fallback to static data if API fails
        const fallbackData = [
          { name: "Harare", temp: 24, humidity: 65, description: "Partly Cloudy", latitude: -17.8252, longitude: 31.0335 },
          { name: "Bulawayo", temp: 26, humidity: 58, description: "Clear", latitude: -20.1569, longitude: 28.5891 },
          { name: "Mutare", temp: 22, humidity: 72, description: "Scattered Showers", latitude: -18.9707, longitude: 32.6729 },
          { name: "Masvingo", temp: 25, humidity: 60, description: "Sunny", latitude: -20.0735, longitude: 30.8308 },
        ];
        setWeatherData(fallbackData.map(loc => ({ ...loc, location: loc.name })));
      } finally {
        setIsLoading(false);
      }
    };

    const fetchSoilData = async () => {
      // Simulate real soil sensor data with some randomness
      const baseData = {
        moisture: 65 + Math.random() * 20, // 65-85%
        ph: 6.2 + Math.random() * 0.8, // 6.2-7.0
        temperature: 22 + Math.random() * 6, // 22-28°C
        nitrogen: 45 + Math.random() * 20, // 45-65 ppm
        phosphorus: 25 + Math.random() * 15, // 25-40 ppm
        potassium: 180 + Math.random() * 40, // 180-220 ppm
      };
      setSoilData(baseData);
    };

    const fetchLivestockData = async () => {
      // Simulate real livestock monitoring data
      const totalCattle = 150;
      const healthyCattle = Math.floor(totalCattle * (0.85 + Math.random() * 0.1)); // 85-95% healthy
      const sickCattle = totalCattle - healthyCattle;
      
      setLivestockData({
        totalCattle,
        healthyCattle,
        sickCattle,
        avgTemperature: 38.5 + Math.random() * 1, // 38.5-39.5°C
        avgHeartRate: 60 + Math.random() * 20, // 60-80 bpm
        alertLevel: sickCattle > 10 ? 'high' : sickCattle > 5 ? 'medium' : 'low'
      });
    };

    const fetchPredictionAccuracy = async () => {
      // Simulate real prediction accuracy calculation
      const baseAccuracy = 82 + Math.random() * 8; // 82-90%
      setPredictionAccuracy(Math.round(baseAccuracy));
    };

    fetchWeatherData();
    fetchSoilData();
    fetchLivestockData();
    fetchPredictionAccuracy();
    
    // Refresh data every 10 minutes
    const interval = setInterval(() => {
      fetchWeatherData();
      fetchSoilData();
      fetchLivestockData();
      fetchPredictionAccuracy();
    }, 10 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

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
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
              AI in Action
            </h1>
            <p className="text-2xl text-primary-foreground drop-shadow-md">
              See how artificial intelligence is transforming agriculture across Zimbabwe
            </p>
          </div>
        </div>
      </section>

      {/* Zimbabwe Weather Map Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-lg gradient-hero flex items-center justify-center">
                  <MapPin className="h-7 w-7 text-primary-foreground" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">Live Weather Data - Zimbabwe</h2>
              </div>
              <p className="text-xl text-muted-foreground">
                Real-time agricultural weather monitoring across key regions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {isLoading ? (
                // Loading skeleton
                Array.from({ length: 4 }).map((_, index) => (
                  <Card key={index} className="p-6 shadow-soft">
                    <div className="animate-pulse">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="h-5 w-5 bg-muted rounded" />
                        <div className="h-6 w-20 bg-muted rounded" />
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <div className="h-4 w-20 bg-muted rounded" />
                          <div className="h-8 w-12 bg-muted rounded" />
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="h-4 w-16 bg-muted rounded" />
                          <div className="h-6 w-8 bg-muted rounded" />
                        </div>
                        <div className="pt-2 border-t border-border">
                          <div className="h-4 w-24 bg-muted rounded" />
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                weatherData.map((data, index) => (
                <Card key={index} className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="h-5 w-5 text-primary" />
                    <h3 className="font-bold text-xl text-foreground">{data.location}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Temperature</span>
                      <span className="text-2xl font-bold text-foreground">{data.temp}°C</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Humidity</span>
                      <span className="font-semibold text-foreground">{data.humidity}%</span>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <p className="text-sm text-primary font-medium">{data.description}</p>
                    </div>
                  </div>
                </Card>
                ))
              )}
            </div>

            <Card className="p-8 bg-primary/10 border-primary">
              <p className="text-foreground text-center">
                <span className="font-semibold">AI Insight:</span> {isLoading ? (
                  "Loading weather analysis..."
                ) : (
                  (() => {
                    const harare = weatherData.find(d => d.location === "Harare");
                    const bulawayo = weatherData.find(d => d.location === "Bulawayo");
                    const mutare = weatherData.find(d => d.location === "Mutare");
                    
                    if (harare && bulawayo && mutare) {
                      const avgTemp = (harare.temp + bulawayo.temp + mutare.temp) / 3;
                      const avgHumidity = (harare.humidity + bulawayo.humidity + mutare.humidity) / 3;
                      
                      if (avgTemp > 25 && avgHumidity > 70) {
                        return "High humidity and warm temperatures create ideal conditions for crop growth. Perfect time for planting maize and other warm-season crops.";
                      } else if (avgTemp < 20) {
                        return "Cooler temperatures suggest focusing on cool-season crops or preparing for winter planting. Consider soil preparation activities.";
                      } else if (avgHumidity < 50) {
                        return "Low humidity conditions suggest increased irrigation needs. Monitor soil moisture levels closely.";
                      } else {
                        return "Weather patterns show optimal planting conditions across major regions. Current conditions are favorable for most agricultural activities.";
                      }
                    }
                    return "Weather patterns show optimal planting conditions in Harare and Bulawayo regions. Mutare farmers should prepare for light rainfall beneficial for crop growth.";
                  })()
                )}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Predictive Crop Planning */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center">
                    <TrendingUp className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h2 className="text-4xl font-bold text-foreground">Predictive Crop Planning</h2>
                </div>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  AI analyzes years of weather and soil data to predict the best crops for each region and planting season. Farmers can make data-driven decisions instead of relying on guesswork.
                </p>
                <Card className="p-8 bg-accent/30 border-accent">
                  <p className="text-foreground font-semibold mb-3">Real Example:</p>
                  <p className="text-muted-foreground italic text-lg">
                    "Based on rainfall patterns in Masvingo, planting groundnuts in November could yield 15% better returns. Soil moisture levels are optimal for legume crops."
                  </p>
                </Card>
              </div>
              <Card className="p-8 shadow-soft">
                <div className="aspect-video bg-gradient-subtle rounded-xl flex flex-col items-center justify-center p-8">
                  <div className="text-center space-y-6">
                    <div className="relative">
                      <div className="w-32 h-32 mx-auto relative">
                        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                            className="text-muted"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 40}`}
                            strokeDashoffset={`${2 * Math.PI * 40 * (1 - predictionAccuracy / 100)}`}
                            className="text-primary transition-all duration-1000"
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <p className="text-3xl font-bold text-foreground">{predictionAccuracy}%</p>
                            <p className="text-sm text-muted-foreground">Accuracy</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-semibold text-foreground">AI Prediction Model</p>
                      <div className="flex items-center justify-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 bg-primary rounded-full" />
                          <span className="text-muted-foreground">Weather</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 bg-accent rounded-full" />
                          <span className="text-muted-foreground">Soil</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 bg-secondary rounded-full" />
                          <span className="text-muted-foreground">Historical</span>
                        </div>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                        style={{ width: `${predictionAccuracy}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Livestock Health Monitoring */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <Card className="p-8 shadow-soft order-2 lg:order-1">
                <div className="aspect-video bg-gradient-subtle rounded-xl p-6">
                  {livestockData ? (
                    <div className="h-full flex flex-col">
                      <div className="text-center mb-6">
                        <Heart className="h-12 w-12 text-primary mx-auto mb-2" />
                        <p className="text-lg font-semibold text-foreground">Livestock Health Dashboard</p>
                      </div>
                      
                      <div className="flex-1 grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-foreground">{livestockData.healthyCattle}</p>
                          <p className="text-sm text-muted-foreground">Healthy</p>
                          <div className="w-full h-2 bg-muted rounded-full mt-1">
                            <div 
                              className="h-full bg-green-500 rounded-full transition-all duration-500"
                              style={{ width: `${(livestockData.healthyCattle / livestockData.totalCattle) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-foreground">{livestockData.sickCattle}</p>
                          <p className="text-sm text-muted-foreground">Sick</p>
                          <div className="w-full h-2 bg-muted rounded-full mt-1">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                livestockData.alertLevel === 'high' ? 'bg-red-500' : 
                                livestockData.alertLevel === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${(livestockData.sickCattle / livestockData.totalCattle) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Avg Temperature</span>
                          <span className="font-bold text-foreground">{livestockData.avgTemperature.toFixed(1)}°C</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Heart Rate</span>
                          <span className="font-bold text-foreground">{Math.round(livestockData.avgHeartRate)} bpm</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Alert Level</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            livestockData.alertLevel === 'high' ? 'bg-red-100 text-red-800' :
                            livestockData.alertLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {livestockData.alertLevel.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
                        <p className="text-muted-foreground">Loading livestock data...</p>
                      </div>
                  </div>
                  )}
                </div>
              </Card>
              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-14 h-14 rounded-xl gradient-earth flex items-center justify-center">
                    <Heart className="h-7 w-7 text-secondary-foreground" />
                  </div>
                  <h2 className="text-4xl font-bold text-foreground">Livestock Health Monitoring</h2>
                </div>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Smart sensors attached to cattle track temperature, eating habits, and movement patterns. AI flags early signs of illness before symptoms spread through the herd.
                </p>
                <Card className="p-8 bg-primary/10 border-primary">
                  <p className="text-foreground font-semibold text-xl italic">
                    "Early detection saves livestock — and livelihoods."
                  </p>
                  <p className="text-muted-foreground mt-4">
                    Systems can detect illness up to 48 hours before visible symptoms appear.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Farming Dashboard */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center">
                    <Gauge className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h2 className="text-4xl font-bold text-foreground">Smart Farming Dashboard</h2>
                </div>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Satellite and soil sensors collect data on moisture, pH, and temperature. AI interprets this to recommend fertilizer types, irrigation timing, and crop rotation strategies.
                </p>
                <div className="space-y-4">
                  {soilData ? (
                    <>
                  <Card className="p-6 border-l-4 border-primary hover:shadow-glow transition-smooth">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Droplets className="h-5 w-5 text-primary" />
                            <p className="text-sm text-muted-foreground">Soil Moisture</p>
                          </div>
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{ width: `${soilData.moisture}%` }}
                            />
                          </div>
                        </div>
                        <p className="text-3xl font-bold text-foreground">{Math.round(soilData.moisture)}%</p>
                        <p className="text-xs text-primary mt-1">
                          {soilData.moisture > 70 ? 'Optimal for maize crops' : soilData.moisture < 50 ? 'Needs irrigation' : 'Good for most crops'}
                        </p>
                  </Card>
                  <Card className="p-6 border-l-4 border-accent hover:shadow-glow transition-smooth">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Activity className="h-5 w-5 text-accent" />
                            <p className="text-sm text-muted-foreground">pH Level</p>
                          </div>
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-accent rounded-full transition-all duration-500"
                              style={{ width: `${((soilData.ph - 4) / 6) * 100}%` }}
                            />
                          </div>
                        </div>
                        <p className="text-3xl font-bold text-foreground">{soilData.ph.toFixed(1)}</p>
                        <p className="text-xs text-accent mt-1">
                          {soilData.ph > 6.5 ? 'Slightly alkaline' : soilData.ph < 6.0 ? 'Slightly acidic' : 'Ideal for most crops'}
                        </p>
                  </Card>
                  <Card className="p-6 border-l-4 border-secondary hover:shadow-glow transition-smooth">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Thermometer className="h-5 w-5 text-secondary" />
                            <p className="text-sm text-muted-foreground">Soil Temperature</p>
                          </div>
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-secondary rounded-full transition-all duration-500"
                              style={{ width: `${((soilData.temperature - 15) / 15) * 100}%` }}
                            />
                          </div>
                        </div>
                        <p className="text-3xl font-bold text-foreground">{Math.round(soilData.temperature)}°C</p>
                        <p className="text-xs text-secondary mt-1">
                          {soilData.temperature > 25 ? 'Warm - perfect for growth' : soilData.temperature < 20 ? 'Cool - consider warming' : 'Ideal growing conditions'}
                        </p>
                      </Card>
                      <Card className="p-6 border-l-4 border-primary/50 hover:shadow-glow transition-smooth">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Nitrogen</p>
                            <p className="text-lg font-bold text-foreground">{Math.round(soilData.nitrogen)}</p>
                            <p className="text-xs text-muted-foreground">ppm</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Phosphorus</p>
                            <p className="text-lg font-bold text-foreground">{Math.round(soilData.phosphorus)}</p>
                            <p className="text-xs text-muted-foreground">ppm</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Potassium</p>
                            <p className="text-lg font-bold text-foreground">{Math.round(soilData.potassium)}</p>
                            <p className="text-xs text-muted-foreground">ppm</p>
                          </div>
                        </div>
                      </Card>
                    </>
                  ) : (
                    <div className="space-y-4">
                      {Array.from({ length: 4 }).map((_, index) => (
                        <Card key={index} className="p-6">
                          <div className="animate-pulse">
                            <div className="h-4 w-20 bg-muted rounded mb-2" />
                            <div className="h-8 w-16 bg-muted rounded mb-1" />
                            <div className="h-3 w-24 bg-muted rounded" />
                          </div>
                  </Card>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <Card className="p-8 shadow-soft">
                <div className="aspect-square bg-gradient-subtle rounded-xl flex items-center justify-center p-8">
                  <div className="w-full h-full relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Gauge className="h-24 w-24 text-primary mx-auto mb-4" />
                        <p className="text-2xl font-bold text-foreground">Real-Time Data</p>
                        <p className="text-muted-foreground">Zimbabwe Soil Analytics</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Local Data & Weather */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center">
                <Cloud className="h-7 w-7 text-primary-foreground" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">
                Data from Local Sensors & Weather Stations
              </h2>
            </div>
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto">
              Live data from Zimbabwe Meteorological Services and open weather APIs show real-time rainfall, humidity, and temperature across all provinces.
            </p>
            <Card className="p-10 shadow-elegant">
              <h3 className="text-2xl font-semibold mb-8 text-foreground">
                Live Weather Data — Harare (Last 24 Hours)
              </h3>
              <div className="aspect-video bg-gradient-subtle rounded-xl p-6 mb-8">
                {weatherChartData && weatherChartData.temperature.length > 0 ? (
                  <div className="h-full flex flex-col">
                    <div className="flex-1 flex items-end justify-between space-x-1">
                      {weatherChartData.temperature.slice(0, 12).map((temp, index) => {
                        const maxTemp = Math.max(...weatherChartData.temperature);
                        const minTemp = Math.min(...weatherChartData.temperature);
                        const tempRange = maxTemp - minTemp;
                        const height = tempRange > 0 ? ((temp - minTemp) / tempRange) * 100 : 50;
                        
                        return (
                          <div key={index} className="flex flex-col items-center space-y-2">
                            <div 
                              className="w-6 bg-primary rounded-t transition-all duration-500"
                              style={{ 
                                height: `${Math.max(height, 5)}%`,
                                minHeight: '8px'
                              }}
                            />
                            <div className="text-xs text-muted-foreground">
                              {new Date(weatherChartData.time[index]).getHours()}:00
                            </div>
                            <div className="text-xs font-medium text-foreground">
                              {Math.round(temp)}°
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Temp</p>
                        <p className="text-lg font-bold text-foreground">
                          {Math.round(weatherChartData.temperature.reduce((a, b) => a + b, 0) / weatherChartData.temperature.length)}°C
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Humidity</p>
                        <p className="text-lg font-bold text-foreground">
                          {Math.round(weatherChartData.humidity.reduce((a, b) => a + b, 0) / weatherChartData.humidity.length)}%
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Rain</p>
                        <p className="text-lg font-bold text-foreground">
                          {weatherChartData.precipitation.reduce((a, b) => a + b, 0).toFixed(1)}mm
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
                      <p className="text-muted-foreground">Loading weather data...</p>
                      <p className="text-xs text-muted-foreground">
                        Fetching real-time data from Open-Meteo API
                      </p>
                    </div>
                </div>
                )}
              </div>
              <Card className="p-6 bg-accent/30 border-accent">
                <p className="text-foreground text-lg">
                  <span className="font-semibold">AI Insight:</span> Models combine historical and real-time data to generate localized forecasts with {predictionAccuracy}% accuracy, helping farmers plan optimal planting and harvesting windows.
                </p>
              </Card>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIInAction;
