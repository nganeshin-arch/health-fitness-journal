import { Goal, GoalStatus } from '../models';
import { GoalRepository } from '../repositories';

export class GoalService {
  private repository: GoalRepository;

  constructor() {
    this.repository = new GoalRepository();
  }

  async createGoal(goal: Omit<Goal, 'id' | 'currentValue' | 'status' | 'createdAt' | 'updatedAt'>): Promise<Goal> {
    return this.repository.create(goal);
  }

  async updateGoal(id: string, updates: Partial<Goal>): Promise<Goal> {
    return this.repository.update(id, updates);
  }

  async deleteGoal(id: string): Promise<boolean> {
    return this.repository.delete(id);
  }

  async getGoal(id: string): Promise<Goal | null> {
    return this.repository.findById(id);
  }

  async getAllGoals(): Promise<Goal[]> {
    return this.repository.findAll();
  }

  async getActiveGoals(): Promise<Goal[]> {
    return this.repository.findByStatus(GoalStatus.ACTIVE);
  }

  async markGoalComplete(id: string): Promise<Goal> {
    return this.repository.update(id, { status: GoalStatus.COMPLETED });
  }
}
