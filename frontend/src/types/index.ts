export enum ActivityType {
  RUNNING = 'running',
  CYCLING = 'cycling',
  SWIMMING = 'swimming',
  WALKING = 'walking',
  WEIGHTLIFTING = 'weightlifting',
  YOGA = 'yoga',
  OTHER = 'other'
}

export enum IntensityLevel {
  LOW = 'low',
  MODERATE = 'moderate',
  HIGH = 'high'
}

export interface Activity {
  id: string;
  type: ActivityType;
  duration: number;
  intensity: IntensityLevel;
  date: Date;
  notes?: string;
  caloriesBurned?: number;
  distance?: number;
  createdAt: Date;
  updatedAt: Date;
}

export enum GoalType {
  TOTAL_DURATION = 'total_duration',
  TOTAL_DISTANCE = 'total_distance',
  FREQUENCY = 'frequency',
  WEIGHT_LOSS = 'weight_loss',
  CUSTOM = 'custom'
}

export enum GoalStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  OVERDUE = 'overdue',
  ARCHIVED = 'archived'
}

export interface Goal {
  id: string;
  title: string;
  type: GoalType;
  targetValue: number;
  currentValue: number;
  unit: string;
  targetDate: Date;
  status: GoalStatus;
  relatedActivityTypes: ActivityType[];
  createdAt: Date;
  updatedAt: Date;
}

export enum TimeRange {
  WEEK = '7days',
  MONTH = '30days',
  QUARTER = '90days',
  YEAR = '1year'
}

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

export interface ChartData {
  labels: string[];
  datasets: Dataset[];
}

export interface Dataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string;
}
