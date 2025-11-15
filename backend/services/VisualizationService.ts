import { ChartData, TimeRange, ActivityType, IntensityLevel } from '../models';
import { ActivityRepository, GoalRepository } from '../repositories';
import { subDays, format } from 'date-fns';

export class VisualizationService {
  private activityRepository: ActivityRepository;
  private goalRepository: GoalRepository;

  constructor() {
    this.activityRepository = new ActivityRepository();
    this.goalRepository = new GoalRepository();
  }

  async getActivityFrequencyData(timeRange: TimeRange): Promise<ChartData> {
    const { startDate, endDate } = this.getDateRange(timeRange);
    const activities = this.activityRepository.findByDateRange(startDate, endDate);

    // Group activities by date
    const activityCountByDate = new Map<string, number>();
    
    for (const activity of activities) {
      const dateKey = format(activity.date, 'yyyy-MM-dd');
      activityCountByDate.set(dateKey, (activityCountByDate.get(dateKey) || 0) + 1);
    }

    // Sort dates and create labels and data arrays
    const sortedDates = Array.from(activityCountByDate.keys()).sort();
    const labels = sortedDates.map(date => format(new Date(date), 'MMM dd'));
    const data = sortedDates.map(date => activityCountByDate.get(date) || 0);

    return {
      labels,
      datasets: [{
        label: 'Activities per Day',
        data,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)'
      }]
    };
  }

  async getActivityTypeDistribution(timeRange: TimeRange): Promise<ChartData> {
    const { startDate, endDate } = this.getDateRange(timeRange);
    const activities = this.activityRepository.findByDateRange(startDate, endDate);

    // Count activities by type
    const activityCountByType = new Map<ActivityType, number>();
    
    for (const activity of activities) {
      activityCountByType.set(activity.type, (activityCountByType.get(activity.type) || 0) + 1);
    }

    const labels = Array.from(activityCountByType.keys()).map(type => 
      type.charAt(0).toUpperCase() + type.slice(1)
    );
    const data = Array.from(activityCountByType.values());

    const colors = [
      '#3b82f6', '#10b981', '#f59e0b', '#ef4444', 
      '#8b5cf6', '#ec4899', '#14b8a6'
    ];

    return {
      labels,
      datasets: [{
        label: 'Activities by Type',
        data,
        backgroundColor: colors.slice(0, labels.length)
      }]
    };
  }

  async getProgressTrendData(goalId: string, timeRange: TimeRange): Promise<ChartData> {
    const goal = this.goalRepository.findById(goalId);
    if (!goal) {
      throw new Error(`Goal with id ${goalId} not found`);
    }

    const { startDate, endDate } = this.getDateRange(timeRange);
    const activities = this.activityRepository
      .findByDateRange(startDate, endDate)
      .filter(activity => goal.relatedActivityTypes.includes(activity.type));

    // Calculate cumulative progress by date
    const progressByDate = new Map<string, number>();
    let cumulativeValue = 0;

    activities.sort((a, b) => a.date.getTime() - b.date.getTime());

    for (const activity of activities) {
      const dateKey = format(activity.date, 'yyyy-MM-dd');
      
      switch (goal.type) {
        case 'total_duration':
          cumulativeValue += activity.duration;
          break;
        case 'total_distance':
          cumulativeValue += activity.distance || 0;
          break;
        case 'frequency':
          cumulativeValue += 1;
          break;
      }

      progressByDate.set(dateKey, cumulativeValue);
    }

    const sortedDates = Array.from(progressByDate.keys()).sort();
    const labels = sortedDates.map(date => format(new Date(date), 'MMM dd'));
    const data = sortedDates.map(date => progressByDate.get(date) || 0);

    return {
      labels,
      datasets: [
        {
          label: 'Progress',
          data,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)'
        },
        {
          label: 'Target',
          data: new Array(labels.length).fill(goal.targetValue),
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)'
        }
      ]
    };
  }

  async getIntensityDistribution(timeRange: TimeRange): Promise<ChartData> {
    const { startDate, endDate } = this.getDateRange(timeRange);
    const activities = this.activityRepository.findByDateRange(startDate, endDate);

    // Count activities by intensity
    const intensityCount = new Map<IntensityLevel, number>();
    
    for (const activity of activities) {
      intensityCount.set(activity.intensity, (intensityCount.get(activity.intensity) || 0) + 1);
    }

    const labels = Array.from(intensityCount.keys()).map(intensity => 
      intensity.charAt(0).toUpperCase() + intensity.slice(1)
    );
    const data = Array.from(intensityCount.values());

    const colors = {
      [IntensityLevel.LOW]: '#10b981',
      [IntensityLevel.MODERATE]: '#f59e0b',
      [IntensityLevel.HIGH]: '#ef4444'
    };

    return {
      labels,
      datasets: [{
        label: 'Activities by Intensity',
        data,
        backgroundColor: Array.from(intensityCount.keys()).map(intensity => colors[intensity])
      }]
    };
  }

  private getDateRange(timeRange: TimeRange): { startDate: Date; endDate: Date } {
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
        startDate = subDays(endDate, 30);
    }

    return { startDate, endDate };
  }
}
