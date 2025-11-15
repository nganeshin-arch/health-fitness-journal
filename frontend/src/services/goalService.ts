import { apiClient } from './api';
import { Goal, GoalStatus } from '../types';

export const goalService = {
  async createGoal(goal: Omit<Goal, 'id' | 'currentValue' | 'status' | 'createdAt' | 'updatedAt'>): Promise<Goal> {
    return apiClient.post<Goal>('/goals', goal);
  },

  async getAllGoals(): Promise<Goal[]> {
    return apiClient.get<Goal[]>('/goals');
  },

  async getGoal(id: string): Promise<Goal> {
    return apiClient.get<Goal>(`/goals/${id}`);
  },

  async getGoalsByStatus(status: GoalStatus): Promise<Goal[]> {
    return apiClient.get<Goal[]>(`/goals?status=${status}`);
  },

  async updateGoal(id: string, updates: Partial<Goal>): Promise<Goal> {
    return apiClient.put<Goal>(`/goals/${id}`, updates);
  },

  async deleteGoal(id: string): Promise<void> {
    return apiClient.delete<void>(`/goals/${id}`);
  },

  async markGoalComplete(id: string): Promise<Goal> {
    return apiClient.post<Goal>(`/goals/${id}/complete`);
  },
};
