import { useEffect } from 'react';
import { useGoals } from '../contexts';
import { GoalCard } from './GoalCard';

export const GoalList = () => {
  const { goals, loading, error, fetchGoals } = useGoals();

  useEffect(() => {
    fetchGoals();
  }, [fetchGoals]);

  if (loading) return <div className="loading">Loading goals...</div>;
  if (error) return <div className="error-message">Error: {error}</div>;
  if (goals.length === 0) {
    return (
      <div className="empty-state">
        <h3>No goals yet</h3>
        <p>Create your first fitness goal to start tracking progress!</p>
      </div>
    );
  }

  return (
    <div className="goal-list">
      {goals.map(goal => (
        <GoalCard key={goal.id} goal={goal} />
      ))}
    </div>
  );
};
