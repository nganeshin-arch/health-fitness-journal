import { ActivityType } from './Activity';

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
