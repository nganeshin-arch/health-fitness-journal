import { apiClient } from './api';
import { ProgressData, ProgressPoint, TimeRange } from '../types';

export const progressService = {
  async getGoalProgress(goalId: string): Promise<ProgressData> {
    return apiClient.get<ProgressData>(`/progress/${goalId}`);
  },

  async getProgressHistory(goalId: string, timeRange: TimeRange): Promise<ProgressPoint[]> {
    return apiClient.get<ProgressPoint[]>(`/progress/${goalId}/history?timeRange=${timeRange}`);
  },
};
