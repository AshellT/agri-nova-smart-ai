/**
 * Farming Data Service for Zimbabwe
 * Provides comprehensive farming information, crop data, and agricultural advice
 */

export interface CropData {
  name: string;
  shonaName: string;
  ndebeleName: string;
  plantingSeason: string;
  harvestTime: string;
  waterNeeds: string;
  soilType: string;
  commonPests: string[];
  commonDiseases: string[];
  yieldPerHectare: string;
  marketPrice: string;
  growingTips: string[];
}

export interface PestData {
  name: string;
  shonaName: string;
  affectedCrops: string[];
  symptoms: string[];
  prevention: string[];
  treatment: string[];
  severity: 'low' | 'medium' | 'high';
}

export interface DiseaseData {
  name: string;
  shonaName: string;
  affectedCrops: string[];
  symptoms: string[];
  prevention: string[];
  treatment: string[];
  severity: 'low' | 'medium' | 'high';
}

export class FarmingDataService {
  private apiKey: string;
  private baseUrl = 'https://www.alphavantage.co/query';

  constructor() {
    this.apiKey = import.meta.env.VITE_ALPHAVANTAGE_API_KEY || '';
  }

  private crops: CropData[] = [
    {
      name: "Maize",
      shonaName: "Chibage",
      ndebeleName: "Ummbila",
      plantingSeason: "November - December",
      harvestTime: "April - June",
      waterNeeds: "High during flowering",
      soilType: "Well-drained loamy soil",
      commonPests: ["Stalk borer", "Armyworm", "Fall armyworm"],
      commonDiseases: ["Maize streak virus", "Grey leaf spot", "Rust"],
      yieldPerHectare: "2-8 tons",
      marketPrice: "US$200-400 per ton",
      growingTips: [
        "Plant in rows 75cm apart",
        "Apply fertilizer at planting and 6 weeks later",
        "Control weeds regularly",
        "Harvest when kernels are hard"
      ]
    },
    {
      name: "Sorghum",
      shonaName: "Mapfunde",
      ndebeleName: "Amabele",
      plantingSeason: "November - January",
      harvestTime: "May - July",
      waterNeeds: "Low to moderate",
      soilType: "Sandy loam to clay",
      commonPests: ["Sorghum midge", "Stem borer", "Aphids"],
      commonDiseases: ["Anthracnose", "Downy mildew", "Rust"],
      yieldPerHectare: "1-4 tons",
      marketPrice: "US$150-300 per ton",
      growingTips: [
        "Plant in rows 60cm apart",
        "Drought tolerant crop",
        "Good for dry areas",
        "Harvest when heads are dry"
      ]
    },
    {
      name: "Groundnuts",
      shonaName: "Nzungu",
      ndebeleName: "Amantongomane",
      plantingSeason: "December - January",
      harvestTime: "May - June",
      waterNeeds: "Moderate",
      soilType: "Sandy loam",
      commonPests: ["Aphids", "Thrips", "White grubs"],
      commonDiseases: ["Early leaf spot", "Late leaf spot", "Rust"],
      yieldPerHectare: "0.5-2 tons",
      marketPrice: "US$400-800 per ton",
      growingTips: [
        "Plant in rows 45cm apart",
        "Inoculate seeds with rhizobia",
        "Control weeds early",
        "Harvest when leaves turn yellow"
      ]
    },
    {
      name: "Cotton",
      shonaName: "Donje",
      ndebeleName: "Ukotini",
      plantingSeason: "November - December",
      harvestTime: "April - July",
      waterNeeds: "High during flowering",
      soilType: "Well-drained clay loam",
      commonPests: ["Bollworm", "Aphids", "Whitefly"],
      commonDiseases: ["Bacterial blight", "Verticillium wilt", "Fusarium wilt"],
      yieldPerHectare: "0.5-2 tons",
      marketPrice: "US$1,500-2,500 per ton",
      growingTips: [
        "Plant in rows 90cm apart",
        "Apply fertilizer at planting",
        "Control pests regularly",
        "Harvest when bolls open"
      ]
    }
  ];

  private pests: PestData[] = [
    {
      name: "Fall Armyworm",
      shonaName: "Gonye rehondo",
      affectedCrops: ["Maize", "Sorghum", "Cotton"],
      symptoms: ["Holes in leaves", "Damaged growing points", "Reduced yield"],
      prevention: ["Early planting", "Crop rotation", "Clean fields"],
      treatment: ["Bacillus thuringiensis", "Spinosad", "Chlorantraniliprole"],
      severity: "high"
    },
    {
      name: "Aphids",
      shonaName: "Zvipembenene zvinonwa",
      affectedCrops: ["Groundnuts", "Cotton", "Vegetables"],
      symptoms: ["Curled leaves", "Stunted growth", "Honeydew secretion"],
      prevention: ["Natural predators", "Resistant varieties", "Proper spacing"],
      treatment: ["Neem oil", "Soap solution", "Pyrethroids"],
      severity: "medium"
    }
  ];

  private diseases: DiseaseData[] = [
    {
      name: "Maize Streak Virus",
      shonaName: "Chirwere chechibage",
      affectedCrops: ["Maize"],
      symptoms: ["Yellow streaks on leaves", "Stunted growth", "Poor yield"],
      prevention: ["Resistant varieties", "Control leafhoppers", "Early planting"],
      treatment: ["No cure", "Remove infected plants", "Plant resistant varieties"],
      severity: "high"
    },
    {
      name: "Grey Leaf Spot",
      shonaName: "Chirwere chemashizha",
      affectedCrops: ["Maize"],
      symptoms: ["Grey spots on leaves", "Yellowing", "Reduced photosynthesis"],
      prevention: ["Crop rotation", "Proper spacing", "Resistant varieties"],
      treatment: ["Fungicides", "Remove infected debris", "Improve air circulation"],
      severity: "medium"
    }
  ];

  /**
   * Get crop information by name
   */
  getCropData(cropName: string): CropData | null {
    const crop = this.crops.find(c => 
      c.name.toLowerCase().includes(cropName.toLowerCase()) ||
      c.shonaName.toLowerCase().includes(cropName.toLowerCase()) ||
      c.ndebeleName.toLowerCase().includes(cropName.toLowerCase())
    );
    return crop || null;
  }

  /**
   * Get all crops
   */
  getAllCrops(): CropData[] {
    return this.crops;
  }

  /**
   * Get pest information
   */
  getPestData(pestName: string): PestData | null {
    const pest = this.pests.find(p => 
      p.name.toLowerCase().includes(pestName.toLowerCase()) ||
      p.shonaName.toLowerCase().includes(pestName.toLowerCase())
    );
    return pest || null;
  }

  /**
   * Get disease information
   */
  getDiseaseData(diseaseName: string): DiseaseData | null {
    const disease = this.diseases.find(d => 
      d.name.toLowerCase().includes(diseaseName.toLowerCase()) ||
      d.shonaName.toLowerCase().includes(diseaseName.toLowerCase())
    );
    return disease || null;
  }

  /**
   * Get farming advice based on season
   */
  getSeasonalAdvice(): string {
    const month = new Date().getMonth() + 1;
    
    if (month >= 11 || month <= 3) {
      return "Mwaka wemvura - nguva yakanaka yekudyara chibage, mapfunde, nzungu. Ita shuwa kuti mbeu dzakachena uye dzakasimba. Gadzirira kudyara munaNovember kana December.";
    } else if (month >= 4 && month <= 6) {
      return "Kutanga kwemwaka wekupisa - gadzirira kukohwa zvirimwa. Chengetedza mvura yemvura. Tarisa zvirimwa zvinoda kukohwa.";
    } else {
      return "Mwaka wekupisa - gadzirira mwaka unotevera. Ita shuwa kuti unochengetedza mvura uye unogadzirira ivhu. Funga nezvekudyara mwaka unotevera.";
    }
  }

  /**
   * Get commodity price from Alpha Vantage
   */
  private async getCommodityPrice(symbol: string): Promise<string | null> {
    if (!this.apiKey) {
      return null;
    }

    try {
      const response = await fetch(
        `${this.baseUrl}?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${this.apiKey}&outputsize=compact`
      );

      if (!response.ok) {
        console.error(`Alpha Vantage API error: ${response.status}`);
        return null;
      }

      const data = await response.json();

      if (data['Error Message'] || data['Note']) {
        console.error('Alpha Vantage API limit or error:', data);
        return null;
      }

      const timeSeries = data['Time Series (Daily)'];
      if (!timeSeries) {
        return null;
      }

      const latestDate = Object.keys(timeSeries)[0];
      const latestData = timeSeries[latestDate];
      const price = parseFloat(latestData['4. close']);

      return `US$${price.toFixed(2)} per unit`;
    } catch (error) {
      console.error('Commodity price fetch error:', error);
      return null;
    }
  }

  /**
   * Get market prices for crops (with API fallback to static)
   */
  async getMarketPrices(): Promise<{ [key: string]: string }> {
    const prices: { [key: string]: string } = {};

    // Map crops to commodity symbols
    const commodityMap: { [key: string]: string } = {
      'Maize': 'CORN',
      'Sorghum': 'WHEAT', // Closest match
      'Groundnuts': 'SOYBEAN', // Closest match
      'Cotton': 'COTTON'
    };

    for (const crop of this.crops) {
      const symbol = commodityMap[crop.name];
      let price = crop.marketPrice; // Default static

      if (symbol) {
        const apiPrice = await this.getCommodityPrice(symbol);
        if (apiPrice) {
          price = apiPrice;
        }
      }

      prices[crop.name] = price;
      prices[crop.shonaName] = price;
    }

    return prices;
  }

  /**
   * Get farming tips for a specific crop
   */
  getCropTips(cropName: string): string[] {
    const crop = this.getCropData(cropName);
    return crop ? crop.growingTips : [];
  }

  /**
   * Search for farming information
   */
  searchFarmingInfo(query: string): {
    crops: CropData[];
    pests: PestData[];
    diseases: DiseaseData[];
  } {
    const lowerQuery = query.toLowerCase();
    
    const matchingCrops = this.crops.filter(crop => 
      crop.name.toLowerCase().includes(lowerQuery) ||
      crop.shonaName.toLowerCase().includes(lowerQuery) ||
      crop.ndebeleName.toLowerCase().includes(lowerQuery)
    );

    const matchingPests = this.pests.filter(pest => 
      pest.name.toLowerCase().includes(lowerQuery) ||
      pest.shonaName.toLowerCase().includes(lowerQuery) ||
      pest.affectedCrops.some(crop => crop.toLowerCase().includes(lowerQuery))
    );

    const matchingDiseases = this.diseases.filter(disease => 
      disease.name.toLowerCase().includes(lowerQuery) ||
      disease.shonaName.toLowerCase().includes(lowerQuery) ||
      disease.affectedCrops.some(crop => crop.toLowerCase().includes(lowerQuery))
    );

    return {
      crops: matchingCrops,
      pests: matchingPests,
      diseases: matchingDiseases
    };
  }
}

// Export singleton instance
export const farmingDataService = new FarmingDataService();
