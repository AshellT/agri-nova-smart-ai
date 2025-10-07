/**
 * Weather Service for Zimbabwe
 * Provides real-time weather data for farming decisions
 */

export interface WeatherData {
  location: string;
  temperature: number;
  humidity: number;
  precipitation: number;
  windSpeed: number;
  description: string;
  timestamp: string;
  forecast?: WeatherForecast[];
}

export interface WeatherForecast {
  date: string;
  temperature: number;
  precipitation: number;
  description: string;
}

export class WeatherService {
  private apiKey: string;
  private baseUrl = 'https://api.open-meteo.com/v1/forecast';

  constructor() {
    this.apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY || 'free'; // Open-Meteo is free, but we can use HF key for other services
  }

  /**
   * Get current weather for a location in Zimbabwe
   */
  async getCurrentWeather(location: string): Promise<WeatherData | null> {
    try {
      const coordinates = this.getCoordinates(location);
      if (!coordinates) {
        console.error(`Location ${location} not found`);
        return null;
      }

      const response = await fetch(
        `${this.baseUrl}?latitude=${coordinates.lat}&longitude=${coordinates.lng}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&timezone=Africa/Harare&forecast_days=1`
      );

      if (!response.ok) {
        console.error(`Weather API error: ${response.status}`);
        return null;
      }

      const data = await response.json();
      console.log('Weather API response:', data);
      
      // Check if the response has the expected structure
      if (!data.current || typeof data.current.temperature_2m === 'undefined') {
        console.error('Unexpected weather API response structure:', data);
        return null;
      }
      
      return {
        location: location,
        temperature: Math.round(data.current.temperature_2m),
        humidity: data.current.relative_humidity_2m,
        precipitation: data.current.precipitation,
        windSpeed: data.current.wind_speed_10m,
        description: this.getWeatherDescription(data.current.temperature_2m, data.current.precipitation),
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Weather service error:', error);
      return null;
    }
  }

  /**
   * Get 7-day weather forecast
   */
  async getWeatherForecast(location: string): Promise<WeatherForecast[] | null> {
    try {
      const coordinates = this.getCoordinates(location);
      if (!coordinates) {
        throw new Error(`Location ${location} not found`);
      }

      const response = await fetch(
        `${this.baseUrl}?latitude=${coordinates.lat}&longitude=${coordinates.lng}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Africa/Harare&forecast_days=7`
      );

      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }

      const data = await response.json();
      
      return data.daily.time.map((date: string, index: number) => ({
        date: date,
        temperature: Math.round((data.daily.temperature_2m_max[index] + data.daily.temperature_2m_min[index]) / 2),
        precipitation: data.daily.precipitation_sum[index],
        description: this.getWeatherDescription(
          (data.daily.temperature_2m_max[index] + data.daily.temperature_2m_min[index]) / 2,
          data.daily.precipitation_sum[index]
        ),
      }));
    } catch (error) {
      console.error('Weather forecast error:', error);
      return null;
    }
  }

  /**
   * Get farming recommendations based on weather
   */
  getFarmingRecommendations(weather: WeatherData): string {
    const recommendations = [];

    // Temperature recommendations
    if (weather.temperature < 10) {
      recommendations.push("Chando chakanyanya - chengetedza zvirimwa zvako. Use frost protection methods.");
    } else if (weather.temperature > 35) {
      recommendations.push("Kupisa kwakanyanya - ita shuwa kuti zvirimwa zvinowana mvura yakakwana.");
    }

    // Precipitation recommendations
    if (weather.precipitation > 20) {
      recommendations.push("Mvura yakawanda - tarisa kuti mvura inoyerera zvakanaka. Avoid waterlogging.");
    } else if (weather.precipitation < 1) {
      recommendations.push("Kushaya mvura - ita shuwa kuti unopa mvura kuzvirimwa zvinoda.");
    }

    // Wind recommendations
    if (weather.windSpeed > 15) {
      recommendations.push("Mhepo yakasimba - chengetedza zvirimwa zvitsva kubva kumhepo.");
    }

    // Humidity recommendations
    if (weather.humidity > 80) {
      recommendations.push("Mvura yakawanda mumhepo - tarisa kuti zvirimwa zvinopisa zvakanaka kudzivirira fungal diseases.");
    }

    return recommendations.length > 0 
      ? recommendations.join(' ') 
      : "Mamiriro ekunze akanaka ekurima. Ramba uchitarisa zvirimwa zako.";
  }

  /**
   * Get coordinates for Zimbabwean cities
   */
  private getCoordinates(location: string): { lat: number; lng: number } | null {
    const cities: { [key: string]: { lat: number; lng: number } } = {
      'harare': { lat: -17.8292, lng: 31.0522 },
      'bulawayo': { lat: -20.1569, lng: 28.5891 },
      'mutare': { lat: -18.9707, lng: 32.6729 },
      'masvingo': { lat: -20.0735, lng: 30.8275 },
      'gweru': { lat: -19.4500, lng: 29.8167 },
      'kwekwe': { lat: -18.9281, lng: 29.8149 },
      'kadoma': { lat: -18.3333, lng: 29.9167 },
      'chinhoyi': { lat: -17.3667, lng: 30.2000 },
      'marondera': { lat: -18.1833, lng: 31.5500 },
      'chegutu': { lat: -18.1333, lng: 30.1500 },
      'zimbabwe': { lat: -19.0154, lng: 29.1549 }, // Center of Zimbabwe
    };

    return cities[location.toLowerCase()] || null;
  }

  /**
   * Get weather description based on temperature and precipitation
   */
  private getWeatherDescription(temperature: number, precipitation: number): string {
    if (precipitation > 10) {
      return temperature > 25 ? "Heavy rain and warm" : "Heavy rain and cool";
    } else if (precipitation > 1) {
      return temperature > 25 ? "Light rain and warm" : "Light rain and cool";
    } else if (precipitation > 0) {
      return temperature > 25 ? "Drizzle and warm" : "Drizzle and cool";
    } else {
      return temperature > 30 ? "Sunny and hot" : temperature > 20 ? "Sunny and warm" : "Sunny and cool";
    }
  }

  /**
   * Get seasonal farming advice for Zimbabwe
   */
  getSeasonalAdvice(): string {
    const month = new Date().getMonth() + 1; // 1-12
    
    if (month >= 11 || month <= 3) {
      // Rainy season (Nov-Mar)
      return "Mwaka wemvura - nguva yakanaka yekudyara chibage, mapfunde, nzungu. Ita shuwa kuti mbeu dzakachena uye dzakasimba.";
    } else if (month >= 4 && month <= 6) {
      // Early dry season (Apr-Jun)
      return "Kutanga kwemwaka wekupisa - gadzirira kukohwa zvirimwa. Chengetedza mvura yemvura.";
    } else {
      // Late dry season (Jul-Oct)
      return "Mwaka wekupisa - gadzirira mwaka unotevera. Ita shuwa kuti unochengetedza mvura uye unogadzirira ivhu.";
    }
  }
}

// Export singleton instance
export const weatherService = new WeatherService();
