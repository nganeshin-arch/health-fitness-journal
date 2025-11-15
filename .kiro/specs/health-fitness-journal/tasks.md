# Implementation Plan

- [x] 1. Set up project structure and dependencies




  - Initialize Node.js project with TypeScript configuration
  - Install backend dependencies (express, better-sqlite3, cors, date-fns)
  - Initialize React frontend with TypeScript using Vite
  - Install frontend dependencies (react-chartjs-2, chart.js, date-fns)
  - Create directory structure for backend (routes, services, repositories, models) and frontend (components, services, types)
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_

- [x] 2. Implement database layer and data models

- [x] 2.1 Create database initialization and schema


  - Write database initialization script to create SQLite database file
  - Implement SQL schema for activities table with indexes
  - Implement SQL schema for goals table with indexes
  - Create database connection module with error handling
  - _Requirements: 1.3, 2.2_

- [x] 2.2 Define TypeScript data models and enums

  - Create Activity interface with all required fields
  - Create Goal interface with all required fields
  - Define ActivityType, IntensityLevel, GoalType, and GoalStatus enums
  - Create supporting interfaces (ProgressData, ProgressPoint, ChartData, Dataset)
  - _Requirements: 1.2, 2.2_

- [x] 2.3 Implement ActivityRepository


  - Write create method with INSERT SQL query
  - Write update method with UPDATE SQL query and 24-hour edit validation
  - Write delete method with DELETE SQL query
  - Write findById, findAll, findByDateRange, and findByType query methods
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 5.1, 5.2, 5.3_

- [x] 2.4 Implement GoalRepository


  - Write create method with INSERT SQL query and future date validation
  - Write update method with UPDATE SQL query
  - Write delete method with DELETE SQL query
  - Write findById, findAll, and findByStatus query methods
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [x] 3. Implement backend services

- [x] 3.1 Implement ActivityService


  - Create createActivity method that calls ActivityRepository.create
  - Create updateActivity method with validation logic
  - Create deleteActivity method that triggers goal progress updates
  - Create getActivity, getAllActivities, getActivitiesByDateRange, and getActivitiesByType methods
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 5.1, 5.2, 5.3_

- [x] 3.2 Implement GoalService


  - Create createGoal method that initializes currentValue to 0 and status to ACTIVE
  - Create updateGoal method with validation
  - Create deleteGoal method
  - Create getGoal, getAllGoals, getActiveGoals, and markGoalComplete methods
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 3.3 Implement ProgressService


  - Create calculateGoalProgress method that queries activities and aggregates data
  - Implement aggregation logic for different goal types (duration sum, distance sum, frequency count)
  - Create updateGoalProgress method that recalculates and updates goal currentValue
  - Create getProgressHistory method that returns time-series progress data
  - Create checkOverdueGoals method that identifies and marks overdue goals
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 3.4 Implement VisualizationService


  - Create getActivityFrequencyData method that groups activities by date
  - Create getActivityTypeDistribution method that counts activities by type
  - Create getProgressTrendData method that tracks goal progress over time
  - Create getIntensityDistribution method that groups activities by intensity
  - Implement data transformation to ChartData format for all methods
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 4. Implement REST API endpoints


- [x] 4.1 Create Express server setup


  - Initialize Express app with CORS middleware
  - Configure JSON body parser
  - Set up error handling middleware
  - Create server startup script that initializes database
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_

- [x] 4.2 Implement Activity API routes


  - Create POST /api/activities endpoint that calls ActivityService.createActivity
  - Create GET /api/activities endpoint with query parameter support (type, startDate, endDate)
  - Create GET /api/activities/:id endpoint
  - Create PUT /api/activities/:id endpoint
  - Create DELETE /api/activities/:id endpoint
  - Add request validation and error handling for all endpoints
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 5.2, 5.3, 5.4_

- [x] 4.3 Implement Goal API routes


  - Create POST /api/goals endpoint that calls GoalService.createGoal
  - Create GET /api/goals endpoint with status query parameter support
  - Create GET /api/goals/:id endpoint
  - Create PUT /api/goals/:id endpoint
  - Create DELETE /api/goals/:id endpoint
  - Create POST /api/goals/:id/complete endpoint
  - Add request validation and error handling for all endpoints
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 4.4 Implement Progress API routes


  - Create GET /api/progress/:goalId endpoint that calls ProgressService.calculateGoalProgress
  - Create GET /api/progress/:goalId/history endpoint with timeRange query parameter
  - Add error handling for invalid goal IDs
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 4.5 Implement Visualization API routes


  - Create GET /api/visualizations/activity-frequency endpoint with timeRange parameter
  - Create GET /api/visualizations/activity-types endpoint with timeRange parameter
  - Create GET /api/visualizations/progress-trend/:goalId endpoint with timeRange parameter
  - Create GET /api/visualizations/intensity-distribution endpoint with timeRange parameter
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 5. Implement frontend API client

- [x] 5.1 Create API client service


  - Create base API client with fetch wrapper and error handling
  - Implement activity API methods (create, get, update, delete, getAll, getByDateRange, getByType)
  - Implement goal API methods (create, get, update, delete, getAll, getActive, markComplete)
  - Implement progress API methods (getProgress, getProgressHistory)
  - Implement visualization API methods (getActivityFrequency, getActivityTypes, getProgressTrend, getIntensityDistribution)
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_

- [x] 6. Implement frontend state management


- [x] 6.1 Create React Context for activities


  - Create ActivityContext with state for activities list
  - Implement context provider with methods to add, update, delete, and fetch activities
  - Add loading and error states
  - _Requirements: 1.1, 1.4, 1.5, 5.1_

- [x] 6.2 Create React Context for goals


  - Create GoalContext with state for goals list
  - Implement context provider with methods to add, update, delete, fetch, and complete goals
  - Add loading and error states
  - _Requirements: 2.1, 2.4, 3.1_

- [x] 7. Implement Activity Management UI components

- [x] 7.1 Create ActivityForm component


  - Build form with fields for type, duration, intensity, date, notes, calories, distance
  - Implement form validation (required fields, positive numbers, valid dates)
  - Add submit handler that calls API client
  - Display validation errors inline
  - Support both create and edit modes
  - _Requirements: 1.1, 1.2, 1.4_

- [x] 7.2 Create ActivityCard component


  - Display activity details (type, duration, intensity, date)
  - Add edit button that opens ActivityForm in edit mode
  - Add delete button with confirmation dialog
  - Show edit restriction message if activity is older than 24 hours
  - _Requirements: 1.4, 1.5, 5.5_

- [x] 7.3 Create ActivityList component


  - Display activities in reverse chronological order
  - Render ActivityCard for each activity
  - Show empty state when no activities exist
  - Integrate with ActivityContext for data
  - _Requirements: 5.1, 5.5_

- [x] 7.4 Create ActivityFilters component


  - Add dropdown for activity type filter
  - Add date range picker for start and end dates
  - Implement filter logic that updates displayed activities within 2 seconds
  - Add clear filters button
  - _Requirements: 5.2, 5.3, 5.4_

- [x] 8. Implement Goal Management UI components

- [x] 8.1 Create GoalForm component


  - Build form with fields for title, type, targetValue, unit, targetDate, relatedActivityTypes
  - Implement validation (required fields, future date, positive target value)
  - Add submit handler that calls API client
  - Display validation errors inline
  - _Requirements: 2.1, 2.2, 2.3_

- [x] 8.2 Create GoalCard component


  - Display goal details (title, type, target, deadline)
  - Show progress bar with percentage
  - Display status badge (active, completed, overdue)
  - Show remaining days until target date
  - Add complete button for active goals
  - Add edit and delete buttons
  - _Requirements: 2.4, 2.5, 3.1, 3.3_

- [x] 8.3 Create GoalProgress component

  - Display detailed progress metrics (current value, target value, percentage, remaining value)
  - Show days remaining calculation
  - Display on-track indicator
  - Show list of contributing activities
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [x] 8.4 Create GoalList component

  - Display all goals with status indicators
  - Render GoalCard for each goal
  - Show empty state when no goals exist
  - Integrate with GoalContext for data
  - _Requirements: 2.4, 3.5_

- [x] 9. Implement Visualization UI components

- [x] 9.1 Create TimeRangeSelector component

  - Add buttons for 7 days, 30 days, 90 days, and 1 year options
  - Highlight selected time range
  - Emit change event when selection changes
  - _Requirements: 4.3, 4.4_

- [x] 9.2 Create ChartContainer component

  - Create wrapper component that handles chart configuration
  - Implement responsive sizing
  - Add loading state while data is fetching
  - Handle empty data state
  - _Requirements: 4.5_

- [x] 9.3 Create ActivityFrequencyChart component

  - Integrate Chart.js line chart
  - Fetch data from visualization API with selected time range
  - Display activity count per day
  - Update chart within 3 seconds of time range change
  - Add hover tooltips
  - _Requirements: 4.1, 4.3, 4.4, 4.5_

- [x] 9.4 Create ActivityTypeChart component

  - Integrate Chart.js bar chart
  - Fetch data from visualization API with selected time range
  - Display activity count by type
  - Update chart within 3 seconds of time range change
  - Add hover tooltips
  - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [x] 9.5 Create ProgressTrendChart component

  - Integrate Chart.js line chart
  - Fetch progress history data for specific goal
  - Display progress value over time
  - Show target line for reference
  - Add hover tooltips
  - _Requirements: 3.4, 4.3, 4.4, 4.5_

- [x] 10. Implement layout and navigation components

- [x] 10.1 Create Dashboard component

  - Display summary statistics (total activities, active goals, recent achievements)
  - Show recent activities list (last 5)
  - Show active goals with progress bars
  - Add quick action buttons (log activity, create goal)
  - _Requirements: 1.1, 2.1, 3.1, 5.1_

- [x] 10.2 Create Navigation component

  - Add navigation menu with links to Dashboard, Activities, Goals, and Visualizations
  - Highlight active route
  - Make responsive for mobile devices
  - _Requirements: 1.1, 2.1, 4.1, 5.1_

- [x] 10.3 Create Header component

  - Display app title "Health & Fitness Journal"
  - Add user actions section
  - Make responsive for mobile devices
  - _Requirements: 1.1_

- [x] 10.4 Set up routing and main App component

  - Configure React Router with routes for all pages
  - Wrap app with ActivityContext and GoalContext providers
  - Create page components (DashboardPage, ActivitiesPage, GoalsPage, VisualizationsPage)
  - Add global error boundary
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_

- [x] 11. Implement styling


- [x] 11.1 Create global styles and CSS variables

  - Define color palette and typography
  - Create CSS variables for consistent theming
  - Add base styles for forms, buttons, and cards
  - _Requirements: 1.1, 2.1, 4.1, 5.1_

- [x] 11.2 Style Activity components

  - Create CSS modules for ActivityForm, ActivityCard, ActivityList, ActivityFilters
  - Implement responsive layouts
  - Add hover and focus states
  - _Requirements: 1.1, 5.1_

- [x] 11.3 Style Goal components

  - Create CSS modules for GoalForm, GoalCard, GoalProgress, GoalList
  - Style progress bars and status badges
  - Implement responsive layouts
  - _Requirements: 2.1, 3.1_

- [x] 11.4 Style Visualization components

  - Create CSS modules for chart components and TimeRangeSelector
  - Ensure charts are responsive
  - Style loading and empty states
  - _Requirements: 4.1, 4.5_

- [x] 11.5 Style layout components

  - Create CSS modules for Dashboard, Navigation, Header
  - Implement responsive navigation (hamburger menu for mobile)
  - Style dashboard cards and summary sections
  - _Requirements: 1.1, 2.1, 4.1, 5.1_
