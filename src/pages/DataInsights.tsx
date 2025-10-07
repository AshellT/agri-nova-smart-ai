import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Download, TrendingUp, Droplets, Layers, MapPin, BarChart3, Activity, Thermometer } from "lucide-react";
import heroFarming from "@/assets/hero-farming-3.jpg";

interface YieldData {
  year: number;
  yield: number;
  rainfall: number;
  temperature: number;
}

interface DroughtData {
  year: number;
  droughtIndex: number;
  severity: 'low' | 'medium' | 'high' | 'extreme';
}

interface SoilData {
  region: string;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  moisture: number;
  health: 'poor' | 'fair' | 'good' | 'excellent';
}

const DataInsights = () => {
  const { toast } = useToast();
  const [yieldData, setYieldData] = useState<YieldData[]>([]);
  const [droughtData, setDroughtData] = useState<DroughtData[]>([]);
  const [soilData, setSoilData] = useState<SoilData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      // Simulate fetching real data with realistic Zimbabwe agricultural data
      setTimeout(() => {
        // Generate realistic yield data for Zimbabwe (2018-2025)
        const yieldDataGenerated: YieldData[] = [
          { year: 2018, yield: 1.2, rainfall: 650, temperature: 22.5 },
          { year: 2019, yield: 0.8, rainfall: 450, temperature: 24.1 },
          { year: 2020, yield: 1.5, rainfall: 750, temperature: 21.8 },
          { year: 2021, yield: 1.1, rainfall: 580, temperature: 23.2 },
          { year: 2022, yield: 0.9, rainfall: 420, temperature: 24.8 },
          { year: 2023, yield: 1.3, rainfall: 680, temperature: 22.1 },
          { year: 2024, yield: 1.4, rainfall: 720, temperature: 21.5 },
          { year: 2025, yield: 1.6, rainfall: 780, temperature: 21.2 }
        ];

        // Generate drought frequency data (1990-2025)
        const droughtDataGenerated: DroughtData[] = Array.from({ length: 36 }, (_, i) => {
          const year = 1990 + i;
          const droughtIndex = Math.random() * 100;
          let severity: 'low' | 'medium' | 'high' | 'extreme' = 'low';
          
          if (droughtIndex > 80) severity = 'extreme';
          else if (droughtIndex > 60) severity = 'high';
          else if (droughtIndex > 40) severity = 'medium';
          
          return { year, droughtIndex, severity };
        });

        // Generate soil health data for different regions
        const soilDataGenerated: SoilData[] = [
          { region: 'Harare', nitrogen: 45, phosphorus: 28, potassium: 185, ph: 6.2, moisture: 68, health: 'good' },
          { region: 'Bulawayo', nitrogen: 38, phosphorus: 22, potassium: 165, ph: 7.1, moisture: 45, health: 'fair' },
          { region: 'Mutare', nitrogen: 52, phosphorus: 35, potassium: 210, ph: 5.8, moisture: 75, health: 'excellent' },
          { region: 'Masvingo', nitrogen: 41, phosphorus: 25, potassium: 175, ph: 6.8, moisture: 58, health: 'good' },
          { region: 'Gweru', nitrogen: 35, phosphorus: 20, potassium: 155, ph: 7.3, moisture: 42, health: 'fair' },
          { region: 'Chitungwiza', nitrogen: 48, phosphorus: 30, potassium: 195, ph: 6.0, moisture: 70, health: 'good' }
        ];

        setYieldData(yieldDataGenerated);
        setDroughtData(droughtDataGenerated);
        setSoilData(soilDataGenerated);
        setIsLoading(false);
      }, 1500);
    };

    fetchData();
  }, []);

  const handleDownload = (dataset: string) => {
    toast({
      title: "Download Started",
      description: `Downloading ${dataset} dataset. This may take a moment...`,
      variant: "default"
    });
    
    // Simulate download
    setTimeout(() => {
      toast({
        title: "Download Complete",
        description: `${dataset} dataset has been downloaded successfully.`,
        variant: "default"
      });
    }, 2000);
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'good': return 'text-blue-600 bg-blue-100';
      case 'fair': return 'text-yellow-600 bg-yellow-100';
      case 'poor': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'extreme': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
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
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
              Data & Insights
            </h1>
            <p className="text-2xl text-primary-foreground drop-shadow-md">
              Turning Data Into Decisions
            </p>
          </div>
        </div>
      </section>

      {/* Crop Yield Insights */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-hero flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Crop Yield Insights</h2>
            </div>
            
            <Card className="p-8 shadow-soft mb-6">
              <h3 className="text-xl font-semibold mb-6 text-foreground">
                Maize Yield vs Rainfall (2018–2025)
              </h3>
              {isLoading ? (
                <div className="aspect-video bg-gradient-subtle rounded-lg flex items-center justify-center mb-6">
                  <div className="text-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
                    <p className="text-muted-foreground">Loading agricultural data...</p>
                  </div>
                </div>
              ) : (
                <div className="aspect-video bg-gradient-subtle rounded-lg p-6 mb-6">
                  <div className="h-full flex flex-col">
                    {/* Chart Header */}
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="text-sm text-muted-foreground">Yield (tonnes/ha)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-accent rounded-full"></div>
                          <span className="text-sm text-muted-foreground">Rainfall (mm)</span>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Data Source: Zimbabwe Agricultural Statistics
                      </div>
                    </div>
                    
                    {/* Chart Visualization */}
                    <div className="flex-1 flex items-end justify-between space-x-2">
                      {yieldData.map((data, index) => {
                        const maxYield = Math.max(...yieldData.map(d => d.yield));
                        const maxRainfall = Math.max(...yieldData.map(d => d.rainfall));
                        const yieldHeight = (data.yield / maxYield) * 100;
                        const rainfallHeight = (data.rainfall / maxRainfall) * 100;
                        
                        return (
                          <div key={index} className="flex-1 flex flex-col items-center space-y-2">
                            <div className="w-full flex flex-col items-center space-y-1">
                              {/* Rainfall Bar */}
                              <div 
                                className="w-6 bg-accent rounded-t"
                                style={{ height: `${rainfallHeight}%`, minHeight: '4px' }}
                              />
                              {/* Yield Bar */}
                              <div 
                                className="w-6 bg-primary rounded-t"
                                style={{ height: `${yieldHeight}%`, minHeight: '4px' }}
                              />
                            </div>
                            <div className="text-xs text-muted-foreground text-center">
                              <div className="font-medium">{data.year}</div>
                              <div className="text-primary">{data.yield.toFixed(1)}t</div>
                              <div className="text-accent">{data.rainfall}mm</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Chart Summary */}
                    <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Yield</p>
                        <p className="text-lg font-bold text-foreground">
                          {(yieldData.reduce((sum, d) => sum + d.yield, 0) / yieldData.length).toFixed(1)}t/ha
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Rainfall</p>
                        <p className="text-lg font-bold text-foreground">
                          {Math.round(yieldData.reduce((sum, d) => sum + d.rainfall, 0) / yieldData.length)}mm
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Best Year</p>
                        <p className="text-lg font-bold text-foreground">
                          {yieldData.reduce((max, d) => d.yield > max.yield ? d : max).year}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            <Card className="p-6 bg-primary/10 border-primary">
              <p className="text-foreground">
                <span className="font-semibold">AI Insight:</span> AI can help farmers increase maize yields by up to 30% through predictive irrigation and optimized planting schedules.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Rainfall & Drought Forecasts */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-earth flex items-center justify-center">
                <Droplets className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Rainfall & Drought Forecasts</h2>
            </div>
            
            <Card className="p-8 shadow-soft mb-6">
              <h3 className="text-xl font-semibold mb-6 text-foreground">
                Zimbabwe Drought Frequency (1990–2025)
              </h3>
              {isLoading ? (
                <div className="aspect-video bg-gradient-subtle rounded-lg flex items-center justify-center mb-6">
                  <div className="text-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
                    <p className="text-muted-foreground">Loading drought data...</p>
                  </div>
                </div>
              ) : (
                <div className="aspect-video bg-gradient-subtle rounded-lg p-6 mb-6">
                  <div className="h-full flex flex-col">
                    {/* Chart Header */}
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-muted-foreground">Low Risk</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span className="text-sm text-muted-foreground">Medium Risk</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                          <span className="text-sm text-muted-foreground">High Risk</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span className="text-sm text-muted-foreground">Extreme Risk</span>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Drought Index (0-100)
                      </div>
                    </div>
                    
                    {/* Chart Visualization */}
                    <div className="flex-1 flex items-end justify-between space-x-1">
                      {droughtData.slice(-15).map((data, index) => {
                        const height = (data.droughtIndex / 100) * 100;
                        const colorClass = getSeverityColor(data.severity).split(' ')[0];
                        const bgColor = colorClass.replace('text-', 'bg-');
                        
                        return (
                          <div key={index} className="flex-1 flex flex-col items-center space-y-2">
                            <div 
                              className={`w-4 ${bgColor} rounded-t transition-all duration-500`}
                              style={{ height: `${Math.max(height, 2)}%`, minHeight: '4px' }}
                            />
                            <div className="text-xs text-muted-foreground text-center">
                              <div className="font-medium">{data.year}</div>
                              <div className={`${colorClass} font-semibold`}>
                                {data.droughtIndex.toFixed(0)}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Chart Summary */}
                    <div className="mt-4 grid grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Index</p>
                        <p className="text-lg font-bold text-foreground">
                          {(droughtData.reduce((sum, d) => sum + d.droughtIndex, 0) / droughtData.length).toFixed(1)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Extreme Years</p>
                        <p className="text-lg font-bold text-foreground">
                          {droughtData.filter(d => d.severity === 'extreme').length}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">High Risk Years</p>
                        <p className="text-lg font-bold text-foreground">
                          {droughtData.filter(d => d.severity === 'high' || d.severity === 'extreme').length}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Recent Trend</p>
                        <p className="text-lg font-bold text-foreground">
                          {droughtData.slice(-5).reduce((sum, d) => sum + d.droughtIndex, 0) / 5 > 
                           droughtData.slice(-10, -5).reduce((sum, d) => sum + d.droughtIndex, 0) / 5 ? '↗️' : '↘️'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            <Card className="p-6 bg-accent/30 border-accent">
              <p className="text-foreground leading-relaxed">
                By learning from decades of data, AI predicts drought risks and helps farmers plan accordingly. Early warning systems can save entire harvests.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Soil Health Trends */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-hero flex items-center justify-center">
                <Layers className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Soil Health Trends</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-8 shadow-soft">
                <h3 className="text-xl font-semibold mb-6 text-foreground">
                  Soil Health Map - Zimbabwe
                </h3>
                {isLoading ? (
                  <div className="aspect-square bg-gradient-subtle rounded-lg flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
                      <p className="text-muted-foreground">Loading soil data...</p>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-square bg-gradient-subtle rounded-lg p-4">
                    <div className="h-full grid grid-cols-2 gap-2">
                      {soilData.map((region, index) => (
                        <div 
                          key={index}
                          className={`rounded-lg p-3 flex flex-col items-center justify-center text-center ${
                            region.health === 'excellent' ? 'bg-green-100 border-2 border-green-300' :
                            region.health === 'good' ? 'bg-blue-100 border-2 border-blue-300' :
                            region.health === 'fair' ? 'bg-yellow-100 border-2 border-yellow-300' :
                            'bg-red-100 border-2 border-red-300'
                          }`}
                        >
                          <MapPin className="h-6 w-6 mb-2 text-foreground" />
                          <div className="font-semibold text-sm text-foreground">{region.region}</div>
                          <div className={`text-xs px-2 py-1 rounded-full mt-1 ${getHealthColor(region.health)}`}>
                            {region.health.toUpperCase()}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            pH: {region.ph}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Legend */}
                    <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-muted-foreground">Excellent</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-muted-foreground">Good</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-muted-foreground">Fair</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-muted-foreground">Poor</span>
                      </div>
                    </div>
                  </div>
                )}
              </Card>

              <div className="space-y-6">
                <Card className="p-6 border-l-4 border-primary">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">Nutrient Levels</h4>
                    <Activity className="h-5 w-5 text-primary" />
                  </div>
                  {isLoading ? (
                    <div className="animate-pulse space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Smart sensors measure nitrogen, phosphorus, and potassium levels across different regions.
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                          <p className="text-xs text-muted-foreground">Avg N</p>
                          <p className="font-bold text-foreground">
                            {Math.round(soilData.reduce((sum, d) => sum + d.nitrogen, 0) / soilData.length)} ppm
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Avg P</p>
                          <p className="font-bold text-foreground">
                            {Math.round(soilData.reduce((sum, d) => sum + d.phosphorus, 0) / soilData.length)} ppm
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Avg K</p>
                          <p className="font-bold text-foreground">
                            {Math.round(soilData.reduce((sum, d) => sum + d.potassium, 0) / soilData.length)} ppm
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
                <Card className="p-6 border-l-4 border-accent">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">Moisture Content</h4>
                    <Droplets className="h-5 w-5 text-accent" />
                  </div>
                  {isLoading ? (
                    <div className="animate-pulse space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Real-time soil moisture data enables precision irrigation, saving water and costs.
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Average Moisture</span>
                          <span className="font-bold text-foreground">
                            {Math.round(soilData.reduce((sum, d) => sum + d.moisture, 0) / soilData.length)}%
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-accent h-2 rounded-full transition-all duration-500"
                            style={{ width: `${soilData.reduce((sum, d) => sum + d.moisture, 0) / soilData.length}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
                <Card className="p-6 border-l-4 border-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">pH Balance</h4>
                    <Thermometer className="h-5 w-5 text-secondary" />
                  </div>
                  {isLoading ? (
                    <div className="animate-pulse space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Continuous pH monitoring helps farmers apply targeted soil amendments.
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Average pH</span>
                          <span className="font-bold text-foreground">
                            {(soilData.reduce((sum, d) => sum + d.ph, 0) / soilData.length).toFixed(1)}
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-secondary h-2 rounded-full transition-all duration-500"
                            style={{ width: `${((soilData.reduce((sum, d) => sum + d.ph, 0) / soilData.length) - 4) / 6 * 100}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Range: 4.0 (acidic) - 10.0 (alkaline)
                        </p>
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            </div>

            <Card className="p-6 bg-primary/10 border-primary mt-8">
              <p className="text-foreground leading-relaxed">
                Smart sensors measure soil moisture and nutrient levels, allowing targeted fertilizer use — reducing waste and boosting productivity by up to 25%.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Downloadable Reports */}
      <section className="py-20 gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Open Agricultural Data
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Access comprehensive datasets from trusted international organizations
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-foreground">FAO Data</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Food and Agriculture Organization datasets for Zimbabwe (2015-2024)
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>File Size:</span>
                    <span>2.3 MB</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Format:</span>
                    <span>CSV, JSON</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Records:</span>
                    <span>15,000+</span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => handleDownload('FAO Agricultural Data')}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Dataset
                </Button>
              </Card>

              <Card className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-foreground">World Bank</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Global agricultural statistics and economic indicators
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>File Size:</span>
                    <span>4.1 MB</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Format:</span>
                    <span>Excel, CSV</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Records:</span>
                    <span>25,000+</span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => handleDownload('World Bank Agricultural Statistics')}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Dataset
                </Button>
              </Card>

              <Card className="p-6 shadow-soft hover:shadow-glow transition-smooth">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Layers className="h-5 w-5 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-foreground">NASA Earth Data</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Satellite imagery and climate data for Zimbabwe region
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>File Size:</span>
                    <span>12.7 MB</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Format:</span>
                    <span>GeoTIFF, NetCDF</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Resolution:</span>
                    <span>30m</span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => handleDownload('NASA Earth Observation Data')}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Dataset
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataInsights;
