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
