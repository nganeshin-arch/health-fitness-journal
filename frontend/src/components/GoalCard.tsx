import { useState } from 'react';
import { Goal, GoalStatus } from '../types';
import { useGoals } from '../contexts';
import { GoalForm } from './GoalForm';
import { differenceInDays } from 'date-fns';
import './GoalCard.css';

interface GoalCardProps {
  goal: Goal;
}

export const GoalCard = ({ goal }: GoalCardProps) => {
  const { deleteGoal, completeGoal } = useGoals();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const percentage = (goal.currentValue / goal.targetValue) * 100;
  const daysRemaining = differenceInDays(new Date(goal.targetDate), new Date());

  const handleComplete = async () => {
    try {
      await completeGoal(goal.id);
    } catch (error) {
      console.error('Failed to complete goal:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteGoal(goal.id);
    } catch (error) {
      console.error('Failed to delete goal:', error);
    }
  };

  if (isEditing) {
    return (
      <div className="goal-card">
        <GoalForm
          goal={goal}
          onSuccess={() => setIsEditing(false)}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="goal-card">
      <div className="goal-header">
        <h3>{goal.title}</h3>
        <span className={`status-badge ${goal.status}`}>
          {goal.status}
        </span>
      </div>

      <div className="goal-details">
        <div className="detail-item">
          <span className="label">Type:</span>
          <span className="value">{goal.type.replace('_', ' ')}</span>
        </div>
        <div className="detail-item">
          <span className="label">Target:</span>
          <span className="value">{goal.targetValue} {goal.unit}</span>
        </div>
        <div className="detail-item">
          <span className="label">Deadline:</span>
          <span className="value">{new Date(goal.targetDate).toLocaleDateString()}</span>
        </div>
        <div className="detail-item">
          <span className="label">Days Remaining:</span>
          <span className="value">{Math.max(0, daysRemaining)} days</span>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-info">
          <span>{goal.currentValue} / {goal.targetValue} {goal.unit}</span>
          <span>{Math.min(percentage, 100).toFixed(1)}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>

      <div className="goal-actions">
        {goal.status === GoalStatus.ACTIVE && (
          <button onClick={handleComplete} className="btn-complete">
            Mark Complete
          </button>
        )}
        <button onClick={() => setIsEditing(true)} className="btn-edit">
          Edit
        </button>
        <button onClick={() => setShowDeleteConfirm(true)} className="btn-delete">
          Delete
        </button>
      </div>

      {showDeleteConfirm && (
        <div className="delete-confirm">
          <p>Are you sure you want to delete this goal?</p>
          <div className="confirm-actions">
            <button onClick={handleDelete} className="btn-delete">
              Yes, Delete
            </button>
            <button onClick={() => setShowDeleteConfirm(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
