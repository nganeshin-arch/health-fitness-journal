import { useEffect, useState } from 'react';
import { ProgressData } from '../types';
import { progressService } from '../services';

interface GoalProgressProps {
  goalId: string;
}

export const GoalProgress = ({ goalId }: GoalProgressProps) => {
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const data = await progressService.getGoalProgress(goalId);
        setProgress(data);
      } catch (error) {
        console.error('Failed to fetch progress:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, [goalId]);

  if (loading) return <div>Loading progress...</div>;
  if (!progress) return <div>No progress data available</div>;

  return (
    <div className="goal-progress card">
      <h3>Progress Details</h3>
      <div className="progress-metrics">
        <div className="metric">
          <span className="label">Current:</span>
          <span className="value">{progress.currentValue}</span>
        </div>
        <div className="metric">
          <span className="label">Target:</span>
          <span className="value">{progress.targetValue}</span>
        </div>
        <div className="metric">
          <span className="label">Remaining:</span>
          <span className="value">{progress.remainingValue}</span>
        </div>
        <div className="metric">
          <span className="label">Days Left:</span>
          <span className="value">{progress.daysRemaining}</span>
        </div>
        <div className="metric">
          <span className="label">On Track:</span>
          <span className={`value ${progress.isOnTrack ? 'success' : 'warning'}`}>
            {progress.isOnTrack ? 'Yes' : 'No'}
          </span>
        </div>
      </div>
    </div>
  );
};
