export interface ProgressData {
  goalId: string;
  currentValue: number;
  targetValue: number;
  percentage: number;
  remainingValue: number;
  daysRemaining: number;
  isOnTrack: boolean;
}

export interface ProgressPoint {
  date: Date;
  value: number;
}

export enum TimeRange {
  WEEK = '7days',
  MONTH = '30days',
  QUARTER = '90days',
  YEAR = '1year'
}
