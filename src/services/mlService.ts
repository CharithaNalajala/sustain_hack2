import { MetricsData, Tip } from '../types';

// Simple rule-based ML heuristic for personalized tips
// This can be replaced with TensorFlow.js models later

interface MLInsight {
  type: 'high_usage' | 'improvement' | 'achievement' | 'recommendation';
  category: 'energy' | 'water' | 'waste';
  confidence: number; // 0-1
  message: string;
  suggestedTips: string[];
}

class MLService {
  private tips: Tip[] = [
    {
      id: '1',
      title: 'Switch to LED Bulbs',
      description: 'LED bulbs use up to 80% less energy than traditional incandescent bulbs',
      category: 'energy',
      difficulty: 'easy',
      estimatedSavings: '50-100 kWh/year',
      tags: ['lighting', 'electricity', 'easy'],
    },
    {
      id: '2',
      title: 'Unplug Electronics',
      description: 'Unplug devices when not in use to eliminate phantom power draw',
      category: 'energy',
      difficulty: 'easy',
      estimatedSavings: '10-20 kWh/month',
      tags: ['electronics', 'standby', 'easy'],
    },
    {
      id: '3',
      title: 'Fix Water Leaks',
      description: 'A single dripping faucet can waste over 3,000 gallons per year',
      category: 'water',
      difficulty: 'medium',
      estimatedSavings: '1000-3000L/year',
      tags: ['plumbing', 'leaks', 'maintenance'],
    },
    {
      id: '4',
      title: 'Compost Organic Waste',
      description: 'Turn food scraps into nutrient-rich soil amendment',
      category: 'waste',
      difficulty: 'medium',
      estimatedSavings: '30-50% waste reduction',
      tags: ['composting', 'organic', 'gardening'],
    },
    {
      id: '5',
      title: 'Install a Programmable Thermostat',
      description: 'Automatically adjust temperature when youre away to save energy',
      category: 'energy',
      difficulty: 'medium',
      estimatedSavings: '100-200 kWh/year',
      tags: ['heating', 'cooling', 'automation'],
    },
    {
      id: '6',
      title: 'Take Shorter Showers',
      description: 'Reducing shower time by 2 minutes can save 10 gallons per shower',
      category: 'water',
      difficulty: 'easy',
      estimatedSavings: '300-500L/month',
      tags: ['shower', 'bathroom', 'habits'],
    },
  ];

  // Calculate insights based on user metrics
  generatePersonalizedTips(userMetrics: MetricsData[], avgMetrics?: MetricsData): Tip[] {
    if (userMetrics.length === 0) {
      return this.tips.slice(0, 3);
    }

    const latestMetrics = userMetrics[userMetrics.length - 1];
    const insights = this.analyzeMetrics(latestMetrics, userMetrics, avgMetrics);
    
    return this.selectTipsFromInsights(insights);
  }

  private analyzeMetrics(
    current: MetricsData,
    history: MetricsData[],
    average?: MetricsData
  ): MLInsight[] {
    const insights: MLInsight[] = [];

    // Energy analysis
    if (average && current.energy > average.energy * 1.2) {
      insights.push({
        type: 'high_usage',
        category: 'energy',
        confidence: 0.8,
        message: 'Your energy usage is 20% above average',
        suggestedTips: ['1', '2', '5'],
      });
    }

    // Water analysis
    if (average && current.water > average.water * 1.15) {
      insights.push({
        type: 'high_usage',
        category: 'water',
        confidence: 0.7,
        message: 'Your water usage is above average',
        suggestedTips: ['3', '6'],
      });
    }

    // Waste analysis
    if (average && current.waste > average.waste * 1.1) {
      insights.push({
        type: 'high_usage',
        category: 'waste',
        confidence: 0.6,
        message: 'Consider reducing waste generation',
        suggestedTips: ['4'],
      });
    }

    // Trend analysis
    if (history.length >= 3) {
      const recentTrend = this.calculateTrend(history.slice(-3));
      if (recentTrend.energy > 0.1) {
        insights.push({
          type: 'recommendation',
          category: 'energy',
          confidence: 0.75,
          message: 'Your energy usage has been increasing',
          suggestedTips: ['1', '2'],
        });
      }
    }

    return insights;
  }

  private calculateTrend(metrics: MetricsData[]): { energy: number; water: number; waste: number } {
    if (metrics.length < 2) return { energy: 0, water: 0, waste: 0 };

    const first = metrics[0];
    const last = metrics[metrics.length - 1];

    return {
      energy: (last.energy - first.energy) / first.energy,
      water: (last.water - first.water) / first.water,
      waste: (last.waste - first.waste) / first.waste,
    };
  }

  private selectTipsFromInsights(insights: MLInsight[]): Tip[] {
    const selectedTipIds = new Set<string>();
    const personalizedTips: Tip[] = [];

    // Sort insights by confidence and select tips
    insights
      .sort((a, b) => b.confidence - a.confidence)
      .forEach(insight => {
        insight.suggestedTips.forEach(tipId => {
          if (!selectedTipIds.has(tipId) && personalizedTips.length < 3) {
            const tip = this.tips.find(t => t.id === tipId);
            if (tip) {
              selectedTipIds.add(tipId);
              personalizedTips.push({
                ...tip,
                isPersonalized: true,
              });
            }
          }
        });
      });

    // Fill remaining slots with general tips
    while (personalizedTips.length < 3) {
      const remainingTips = this.tips.filter(tip => !selectedTipIds.has(tip.id));
      if (remainingTips.length === 0) break;
      
      const randomTip = remainingTips[Math.floor(Math.random() * remainingTips.length)];
      selectedTipIds.add(randomTip.id);
      personalizedTips.push(randomTip);
    }

    return personalizedTips;
  }

  // Method to integrate TensorFlow.js models (placeholder)
  async loadTensorFlowModel(modelUrl: string): Promise<void> {
    // Implementation would go here when integrating TensorFlow.js
    // Example:
    // const model = await tf.loadLayersModel(modelUrl);
    // this.tfModel = model;
    console.log('TensorFlow.js model integration placeholder');
  }

  // Calculate sustainability score
  calculateSustainabilityScore(metrics: MetricsData, targets: { energy: number; water: number; waste: number }): number {
    const energyScore = Math.max(0, 100 - ((metrics.energy / targets.energy) * 100));
    const waterScore = Math.max(0, 100 - ((metrics.water / targets.water) * 100));
    const wasteScore = Math.max(0, 100 - ((metrics.waste / targets.waste) * 100));

    return Math.round((energyScore + waterScore + wasteScore) / 3);
  }
}

export const mlService = new MLService();