# Health and Fitness Journal - Design Document

## Overview

The Health and Fitness Journal is a web-based application that provides users with a comprehensive platform to track fitness activities, set and monitor goals, and visualize progress through interactive charts. The system follows a modular architecture with clear separation between data management, business logic, and presentation layers.

## Architecture

### Technology Stack

- **Frontend**: React with TypeScript for type safety and component-based UI
- **State Management**: React Context API for global state (user data, activities, goals)
- **Data Persistence**: SQLite database for reliable data storage
- **Database Access**: better-sqlite3 for Node.js SQLite integration
- **Backend**: Node.js with Express for API endpoints
- **Charting Library**: Chart.js with react-chartjs-2 for data visualization
- **Styling**: CSS Modules for component-scoped styling
- **Date Handling**: date-fns for date manipulation and formatting

### System Architecture

```mermaid
graph TB
    UI[User Interface Layer]
    API[API Layer]
    BL[Business Logic Layer]
    DL[Data Access Layer]
    DB[(SQLite Database)]
    
    UI --> |HTTP Requests| API
    API --> |Service Calls| BL
    BL --> |Repository Calls| DL
    DL --> |SQL Queries| DB
    DB --> |Query Results| DL
    DL --> |Data Objects| BL
    BL --> |Response Data| API
    API --> |JSON Response| UI
    
    subgraph "Frontend (React)"
        UC[UI Components]
        SC[State Management]
    end
    
    subgraph "Backend (Node.js + Express)"
        AR[API Routes]
        SV[Services]
        RP[Repositories]
    end
    
    subgraph "Database Schema"
        AT[activities table]
        GT[goals table]
    end
```

## Database Schema

### Activities Table
```sql
CREATE TABLE activities (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  duration INTEGER NOT NULL,
  intensity TEXT NOT NULL,
  date TEXT NOT NULL,
  notes TEXT,
  calories_burned INTEGER,
  distance REAL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_activities_date ON activities(date);
CREATE INDEX idx_activities_type ON activities(type);
```

### Goals Table
```sql
CREATE TABLE goals (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  target_value REAL NOT NULL,
  current_value REAL DEFAULT 0,
  unit TEXT NOT NULL,
  target_date TEXT NOT NULL,
  status TEXT NOT NULL,
  related_activity_types TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_goals_status ON goals(status);
CREATE INDEX idx_goals_target_date ON goals(target_date);
```

## Components and Interfaces

### Data Models

#### Activity Model
```typescript
interface Activity {
  id: string;
  type: ActivityType;
  duration: number; // in minutes
  intensity: IntensityLevel;
  date: Date;
  notes?: string;
  caloriesBurned?: number;
  distance?: number; // in kilometers
  createdAt: Date;
  updatedAt: Date;
}

enum ActivityType {
  RUNNING = 'running',
  CYCLING = 'cycling',
  SWIMMING = 'swimming',
  WALKING = 'walking',
  WEIGHTLIFTING = 'weightlifting',
  YOGA = 'yoga',
  OTHER = 'other'
}

enum IntensityLevel {
  LOW = 'low',
  MODERATE = 'moderate',
  HIGH = 'high'
}
```

#### Goal Model
```typescript
interface Goal {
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

enum GoalType {
  TOTAL_DURATION = 'total_duration',
  TOTAL_DISTANCE = 'total_distance',
  FREQUENCY = 'frequency',
  WEIGHT_LOSS = 'weight_loss',
  CUSTOM = 'custom'
}

enum GoalStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  OVERDUE = 'overdue',
  ARCHIVED = 'archived'
}
```

### Data Access Layer

#### ActivityRepository
Handles database operations for activities:
- `create(activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Activity`
- `update(id: string, updates: Partial<Activity>): Activity`
- `delete(id: string): boolean`
- `findById(id: string): Activity | null`
- `findAll(): Activity[]`
- `findByDateRange(startDate: Date, endDate: Date): Activity[]`
- `findByType(type: ActivityType): Activity[]`

#### GoalRepository
Handles database operations for goals:
- `create(goal: Omit<Goal, 'id' | 'currentValue' | 'status' | 'createdAt' | 'updatedAt'>): Goal`
- `update(id: string, updates: Partial<Goal>): Goal`
- `delete(id: string): boolean`
- `findById(id: string): Goal | null`
- `findAll(): Goal[]`
- `findByStatus(status: GoalStatus): Goal[]`

### Core Services

#### ActivityService
Manages all activity-related operations:
- `createActivity(activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<Activity>`
- `updateActivity(id: string, updates: Partial<Activity>): Promise<Activity>`
- `deleteActivity(id: string): Promise<boolean>`
- `getActivity(id: string): Promise<Activity | null>`
- `getAllActivities(): Promise<Activity[]>`
- `getActivitiesByDateRange(startDate: Date, endDate: Date): Promise<Activity[]>`
- `getActivitiesByType(type: ActivityType): Promise<Activity[]>`

#### GoalService
Manages goal-related operations:
- `createGoal(goal: Omit<Goal, 'id' | 'currentValue' | 'status' | 'createdAt' | 'updatedAt'>): Promise<Goal>`
- `updateGoal(id: string, updates: Partial<Goal>): Promise<Goal>`
- `deleteGoal(id: string): Promise<boolean>`
- `getGoal(id: string): Promise<Goal | null>`
- `getAllGoals(): Promise<Goal[]>`
- `getActiveGoals(): Promise<Goal[]>`
- `markGoalComplete(id: string): Promise<Goal>`

#### ProgressService
Calculates and tracks progress toward goals:
- `calculateGoalProgress(goalId: string): Promise<ProgressData>`
- `updateGoalProgress(goalId: string): Promise<void>`
- `getProgressHistory(goalId: string, timeRange: TimeRange): Promise<ProgressPoint[]>`
- `checkOverdueGoals(): Promise<Goal[]>`

```typescript
interface ProgressData {
  goalId: string;
  currentValue: number;
  targetValue: number;
  percentage: number;
  remainingValue: number;
  daysRemaining: number;
  isOnTrack: boolean;
}

interface ProgressPoint {
  date: Date;
  value: number;
}
```

#### VisualizationService
Prepares data for chart rendering:
- `getActivityFrequencyData(timeRange: TimeRange): Promise<ChartData>`
- `getActivityTypeDistribution(timeRange: TimeRange): Promise<ChartData>`
- `getProgressTrendData(goalId: string, timeRange: TimeRange): Promise<ChartData>`
- `getIntensityDistribution(timeRange: TimeRange): Promise<ChartData>`

```typescript
enum TimeRange {
  WEEK = '7days',
  MONTH = '30days',
  QUARTER = '90days',
  YEAR = '1year'
}

interface ChartData {
  labels: string[];
  datasets: Dataset[];
}

interface Dataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string;
}
```

### API Endpoints

#### Activity Endpoints
- `POST /api/activities` - Create new activity
- `GET /api/activities` - Get all activities (supports query params: type, startDate, endDate)
- `GET /api/activities/:id` - Get specific activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity

#### Goal Endpoints
- `POST /api/goals` - Create new goal
- `GET /api/goals` - Get all goals (supports query param: status)
- `GET /api/goals/:id` - Get specific goal
- `PUT /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal
- `POST /api/goals/:id/complete` - Mark goal as complete

#### Progress Endpoints
- `GET /api/progress/:goalId` - Get current progress for a goal
- `GET /api/progress/:goalId/history` - Get progress history (supports query param: timeRange)

#### Visualization Endpoints
- `GET /api/visualizations/activity-frequency` - Get activity frequency data (supports query param: timeRange)
- `GET /api/visualizations/activity-types` - Get activity type distribution (supports query param: timeRange)
- `GET /api/visualizations/progress-trend/:goalId` - Get progress trend data (supports query param: timeRange)
- `GET /api/visualizations/intensity-distribution` - Get intensity distribution (supports query param: timeRange)

### UI Components

#### Activity Management
- **ActivityForm**: Form for creating/editing activities
- **ActivityList**: Displays filtered list of activities
- **ActivityCard**: Individual activity display with edit/delete actions
- **ActivityFilters**: Filter controls for type and date range

#### Goal Management
- **GoalForm**: Form for creating/editing goals
- **GoalList**: Displays all goals with status indicators
- **GoalCard**: Individual goal display with progress bar
- **GoalProgress**: Detailed progress view with metrics

#### Visualization
- **ChartContainer**: Wrapper component for chart configuration
- **ActivityFrequencyChart**: Line chart showing activity frequency over time
- **ActivityTypeChart**: Bar chart comparing activity types
- **ProgressTrendChart**: Line chart showing goal progress over time
- **TimeRangeSelector**: Controls for selecting visualization time range

#### Layout
- **Dashboard**: Main view with overview of recent activities and active goals
- **Navigation**: App navigation menu
- **Header**: App header with title and user actions

## Data Flow

### Activity Logging Flow
1. User fills out ActivityForm
2. Form validates input data
3. Frontend sends POST request to /api/activities
4. API route calls ActivityService.createActivity()
5. ActivityService calls ActivityRepository.create()
6. Repository executes INSERT SQL query to SQLite database
7. Database returns created activity with ID
8. ProgressService.updateGoalProgress() is triggered for related goals
9. API returns created activity as JSON response
10. Frontend updates state and displays new activity in ActivityList
11. Dashboard refreshes to show updated statistics

### Goal Progress Calculation Flow
1. User creates or views a Goal
2. Frontend sends GET request to /api/progress/:goalId
3. ProgressService retrieves goal from GoalRepository
4. ProgressService queries ActivityRepository for relevant activities based on goal type and related activity types
5. Service aggregates activity data using SQL queries (SUM for duration/distance, COUNT for frequency)
6. Service calculates percentage: (currentValue / targetValue) * 100
7. Service determines if goal is on track based on time elapsed vs progress made
8. Service checks if target date has passed and updates status if overdue
9. Updated progress data is returned as JSON response
10. Frontend displays progress in GoalCard and GoalProgress components

### Visualization Flow
1. User selects time range in TimeRangeSelector
2. Frontend sends GET request to appropriate visualization endpoint with timeRange parameter
3. VisualizationService queries ActivityRepository with date range filter
4. Repository executes SQL query with WHERE clause for date filtering
5. Service transforms query results into chart-compatible format
6. API returns ChartData as JSON response
7. Frontend passes ChartData to appropriate chart component
8. Chart.js renders the visualization
9. User can interact with chart (hover for details, toggle datasets)

## Error Handling

### Validation Errors
- Form inputs are validated before submission
- Invalid dates (past dates for goals, future dates for activities) show inline error messages
- Required fields are marked and validated
- Numeric inputs are validated for positive values

### Data Persistence Errors
- Database connection is established on server startup
- Database initialization creates tables if they don't exist
- All database operations are wrapped in try-catch blocks
- Failed database operations return appropriate HTTP status codes (500 for server errors)
- Connection errors are logged and user receives "Service unavailable" message
- Transaction rollbacks occur on failed multi-step operations

### Data Integrity
- Activity edit window (24 hours) is enforced in ActivityService
- Deleted activities trigger progress recalculation for affected goals
- Goal status updates are atomic operations
- Date validations prevent logical inconsistencies

## Testing Strategy

### Unit Testing
- Test each service method independently with mock data
- Test data model validation logic
- Test calculation functions in ProgressService
- Test data transformation functions in VisualizationService

### Component Testing
- Test form validation and submission
- Test list filtering and sorting
- Test chart rendering with various data sets
- Test user interactions (clicks, form inputs)

### Integration Testing
- Test complete activity logging flow from form to database
- Test goal progress updates when activities are added/deleted
- Test API endpoints with various request payloads
- Test database transactions and rollbacks
- Test navigation between different views

### End-to-End Testing
- Test complete user journeys (create activity → set goal → view progress → visualize data)
- Test data consistency across app reload
- Test edge cases (empty states, maximum data volumes)
