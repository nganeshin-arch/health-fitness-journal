import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ActivityProvider } from './contexts/ActivityContext';
import { GoalProvider } from './contexts/GoalContext';

function App() {
  return (
    <Router>
      <ActivityProvider>
        <GoalProvider>
          <div className="app">
            <header className="header">
              <h1>Health & Fitness Journal</h1>
              <nav className="nav">
                <Link to="/">Dashboard</Link>
                <Link to="/activities">Activities</Link>
                <Link to="/goals">Goals</Link>
                <Link to="/visualizations">Visualizations</Link>
              </nav>
            </header>
            <main className="main">
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/activities" element={<ActivitiesPage />} />
                <Route path="/goals" element={<GoalsPage />} />
                <Route path="/visualizations" element={<VisualizationsPage />} />
              </Routes>
            </main>
          </div>
        </GoalProvider>
      </ActivityProvider>
    </Router>
  );
}

import { Dashboard, ActivityList, ActivityFilters, ActivityForm, GoalList, GoalForm, ActivityFrequencyChart, ActivityTypeChart, TimeRangeSelector } from './components';
import { useState } from 'react';
import { TimeRange } from './types';

const DashboardPage = () => <Dashboard />;

const ActivitiesPage = () => {
  const [showForm, setShowForm] = useState(false);
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2>Activities</h2>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Log Activity'}
        </button>
      </div>
      {showForm && <ActivityForm onSuccess={() => setShowForm(false)} onCancel={() => setShowForm(false)} />}
      <ActivityFilters />
      <ActivityList />
    </div>
  );
};

const GoalsPage = () => {
  const [showForm, setShowForm] = useState(false);
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2>Goals</h2>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Create Goal'}
        </button>
      </div>
      {showForm && <GoalForm onSuccess={() => setShowForm(false)} onCancel={() => setShowForm(false)} />}
      <GoalList />
    </div>
  );
};

const VisualizationsPage = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>(TimeRange.MONTH);
  return (
    <div>
      <h2>Visualizations</h2>
      <TimeRangeSelector selected={timeRange} onChange={setTimeRange} />
      <ActivityFrequencyChart timeRange={timeRange} />
      <ActivityTypeChart timeRange={timeRange} />
    </div>
  );
};

export default App;
