import { Activity, ActivityType } from '../models';
import { ActivityRepository } from '../repositories';

export class ActivityService {
  private repository: ActivityRepository;

  constructor() {
    this.repository = new ActivityRepository();
  }

  async createActivity(activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<Activity> {
    return this.repository.create(activity);
  }

  async updateActivity(id: string, updates: Partial<Activity>): Promise<Activity> {
    return this.repository.update(id, updates);
  }

  async deleteActivity(id: string): Promise<boolean> {
    return this.repository.delete(id);
  }

  async getActivity(id: string): Promise<Activity | null> {
    return this.repository.findById(id);
  }

  async getAllActivities(): Promise<Activity[]> {
    return this.repository.findAll();
  }

  async getActivitiesByDateRange(startDate: Date, endDate: Date): Promise<Activity[]> {
    return this.repository.findByDateRange(startDate, endDate);
  }

  async getActivitiesByType(type: ActivityType): Promise<Activity[]> {
    return this.repository.findByType(type);
  }
}
