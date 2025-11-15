import { ProgressData, ProgressPoint, TimeRange, GoalType, GoalStatus } from '../models';
import { GoalRepository, ActivityRepository } from '../repositories';
import { differenceInDays, subDays, isPast } from 'date-fns';
import { db } from '../database';

export class ProgressService {
  private goalRepository: GoalRepository;
  private activityRepository: ActivityRepository;

  constructor() {
    this.goalRepository = new GoalRepository();
    this.activityRepository = new ActivityRepository();
  }

  async calculateGoalProgress(goalId: string): Promise<ProgressData> {
    const goal = this.goalRepository.findById(goalId);
    if (!goal) {
      throw new Error(`Goal with id ${goalId} not found`);
    }

    // Get activities related to this goal
    const activities = this.activityRepository.findAll().filter(activity =>
      goal.relatedActivityTypes.includes(activity.type)
    );

    // Aggregate data based on goal type
    let currentValue = 0;
    switch (goal.type) {
      case GoalType.TOTAL_DURATION:
        currentValue = activities.reduce((sum, activity) => sum + activity.duration, 0);
        break;
      case GoalType.TOTAL_DISTANCE:
        currentValue = activities.reduce((sum, activity) => sum + (activity.distance || 0), 0);
        break;
      case GoalType.FREQUENCY:
        currentValue = activities.length;
        break;
      default:
        currentValue = goal.currentValue;
    }

    // Update goal's current value
    this.goalRepository.update(goalId, { currentValue });

    // Calculate progress metrics
    const percentage = (currentValue / goal.targetValue) * 100;
    const remainingValue = goal.targetValue - currentValue;
    const daysRemaining = differenceInDays(goal.targetDate, new Date());
    
    // Determine if on track
    const daysSinceStart = differenceInDays(new Date(), goal.createdAt);
    const totalDays = differenceInDays(goal.targetDate, goal.createdAt);
    const expectedProgress = (daysSinceStart / totalDays) * 100;
    const isOnTrack = percentage >= expectedProgress;

    return {
      goalId: goal.id,
      currentValue,
      targetValue: goal.targetValue,
      percentage: Math.min(percentage, 100),
      remainingValue: Math.max(remainingValue, 0),
      daysRemaining: Math.max(daysRemaining, 0),
      isOnTrack
    };
  }

  async updateGoalProgress(goalId: string): Promise<void> {
    await this.calculateGoalProgress(goalId);
  }

  async getProgressHistory(goalId: string, timeRange: TimeRange): Promise<ProgressPoint[]> {
    const goal = this.goalRepository.findById(goalId);
    if (!goal) {
      throw new Error(`Goal with id ${goalId} not found`);
    }

    // Determine date range
    const endDate = new Date();
    let startDate: Date;
    switch (timeRange) {
      case TimeRange.WEEK:
        startDate = subDays(endDate, 7);
        break;
      case TimeRange.MONTH:
        startDate = subDays(endDate, 30);
        break;
      case TimeRange.QUARTER:
        startDate = subDays(endDate, 90);
        break;
      case TimeRange.YEAR:
        startDate = subDays(endDate, 365);
        break;
      default:
        startDate = goal.createdAt;
    }

    // Get activities in date range
    const activities = this.activityRepository
      .findByDateRange(startDate, endDate)
      .filter(activity => goal.relatedActivityTypes.includes(activity.type));

    // Group by date and calculate cumulative progress
    const progressByDate = new Map<string, number>();
    let cumulativeValue = 0;

    activities.sort((a, b) => a.date.getTime() - b.date.getTime());

    for (const activity of activities) {
      const dateKey = activity.date.toISOString().split('T')[0];
      
      switch (goal.type) {
        case GoalType.TOTAL_DURATION:
          cumulativeValue += activity.duration;
          break;
        case GoalType.TOTAL_DISTANCE:
          cumulativeValue += activity.distance || 0;
          break;
        case GoalType.FREQUENCY:
          cumulativeValue += 1;
          break;
      }

      progressByDate.set(dateKey, cumulativeValue);
    }

    // Convert to ProgressPoint array
    return Array.from(progressByDate.entries()).map(([dateStr, value]) => ({
      date: new Date(dateStr),
      value
    }));
  }

  async checkOverdueGoals(): Promise<any[]> {
    const activeGoals = this.goalRepository.findByStatus(GoalStatus.ACTIVE);
    const overdueGoals: any[] = [];

    for (const goal of activeGoals) {
      if (isPast(goal.targetDate) && goal.currentValue < goal.targetValue) {
        this.goalRepository.update(goal.id, { status: GoalStatus.OVERDUE });
        overdueGoals.push(goal);
      }
    }

    return overdueGoals;
  }
}
