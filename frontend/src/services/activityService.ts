import { apiClient } from './api';
import { Activity, ActivityType } from '../types';

export const activityService = {
  async createActivity(activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<Activity> {
    return apiClient.post<Activity>('/activities', activity);
  },

  async getAllActivities(): Promise<Activity[]> {
    return apiClient.get<Activity[]>('/activities');
  },

  async getActivity(id: string): Promise<Activity> {
    return apiClient.get<Activity>(`/activities/${id}`);
  },

  async getActivitiesByType(type: ActivityType): Promise<Activity[]> {
    return apiClient.get<Activity[]>(`/activities?type=${type}`);
  },

  async getActivitiesByDateRange(startDate: Date, endDate: Date): Promise<Activity[]> {
    const start = startDate.toISOString();
    const end = endDate.toISOString();
    return apiClient.get<Activity[]>(`/activities?startDate=${start}&endDate=${end}`);
  },

  async updateActivity(id: string, updates: Partial<Activity>): Promise<Activity> {
    return apiClient.put<Activity>(`/activities/${id}`, updates);
  },

  async deleteActivity(id: string): Promise<void> {
    return apiClient.delete<void>(`/activities/${id}`);
  },
};
