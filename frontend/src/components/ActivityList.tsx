import { useEffect } from 'react';
import { useActivities } from '../contexts';
import { ActivityCard } from './ActivityCard';
import './ActivityList.css';

export const ActivityList = () => {
  const { activities, loading, error, fetchActivities } = useActivities();

  useEffect(() => {
    fetchActivities();
  }, [fetchActivities]);

  if (loading) {
    return <div className="loading">Loading activities...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  if (activities.length === 0) {
    return (
      <div className="empty-state">
        <h3>No activities yet</h3>
        <p>Start logging your fitness activities to track your progress!</p>
      </div>
    );
  }

  return (
    <div className="activity-list">
      {activities.map(activity => (
        <ActivityCard key={activity.id} activity={activity} />
      ))}
    </div>
  );
};
