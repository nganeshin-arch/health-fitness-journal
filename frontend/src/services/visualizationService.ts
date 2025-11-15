import { apiClient } from './api';
import { ChartData, TimeRange } from '../types';

export const visualizationService = {
  async getActivityFrequencyData(timeRange: TimeRange): Promise<ChartData> {
    return apiClient.get<ChartData>(`/visualizations/activity-frequency?timeRange=${timeRange}`);
  },

  async getActivityTypeDistribution(timeRange: TimeRange): Promise<ChartData> {
    return apiClient.get<ChartData>(`/visualizations/activity-types?timeRange=${timeRange}`);
  },

  async getProgressTrendData(goalId: string, timeRange: TimeRange): Promise<ChartData> {
    return apiClient.get<ChartData>(`/visualizations/progress-trend/${goalId}?timeRange=${timeRange}`);
  },

  async getIntensityDistribution(timeRange: TimeRange): Promise<ChartData> {
    return apiClient.get<ChartData>(`/visualizations/intensity-distribution?timeRange=${timeRange}`);
  },
};
