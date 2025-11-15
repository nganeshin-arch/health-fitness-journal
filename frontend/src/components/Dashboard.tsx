import { useEffect } from 'react';
import { useActivities, useGoals } from '../contexts';
import { ActivityCard } from './ActivityCard';
import { GoalCard } from './GoalCard';
import './Dashboard.css';

export const Dashboard = () => {
  const { activities, fetchActivities } = useActivities();
  const { goals, fetchActiveGoals } = useGoals();

  useEffect(() => {
    fetchActivities();
    fetchActiveGoals();
  }, [fetchActivities, fetchActiveGoals]);

  const recentActivities = activities.slice(0, 5);
  const activeGoals = goals.filter(g => g.status === 'active');

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <div className="quick-actions">
          <button className="btn-primary">Log Activity</button>
          <button className="btn-primary">Create Goal</button>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{activities.length}</h3>
          <p>Total Activities</p>
        </div>
        <div className="stat-card">
          <h3>{activeGoals.length}</h3>
          <p>Active Goals</p>
        </div>
        <div className="stat-card">
          <h3>{goals.filter(g => g.status === 'completed').length}</h3>
          <p>Completed Goals</p>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h3>Recent Activities</h3>
          {recentActivities.length > 0 ? (
            recentActivities.map(activity => (
              <ActivityCard key={activity.id} activity={activity} />
            ))
          ) : (
            <p>No recent activities</p>
          )}
        </div>

        <div className="dashboard-section">
          <h3>Active Goals</h3>
          {activeGoals.length > 0 ? (
            activeGoals.map(goal => (
              <GoalCard key={goal.id} goal={goal} />
            ))
          ) : (
            <p>No active goals</p>
          )}
        </div>
      </div>
    </div>
  );
};
