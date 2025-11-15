import { useState } from 'react';
import { Activity } from '../types';
import { useActivities } from '../contexts';
import { ActivityForm } from './ActivityForm';
import { differenceInHours } from 'date-fns';
import './ActivityCard.css';

interface ActivityCardProps {
  activity: Activity;
}

export const ActivityCard = ({ activity }: ActivityCardProps) => {
  const { deleteActivity } = useActivities();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const hoursSinceCreation = differenceInHours(new Date(), new Date(activity.createdAt));
  const canEdit = hoursSinceCreation <= 24;

  const handleDelete = async () => {
    try {
      await deleteActivity(activity.id);
    } catch (error) {
      console.error('Failed to delete activity:', error);
    }
  };

  if (isEditing) {
    return (
      <div className="activity-card">
        <ActivityForm
          activity={activity}
          onSuccess={() => setIsEditing(false)}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="activity-card">
      <div className="activity-header">
        <h3>{activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}</h3>
        <span className={`intensity-badge ${activity.intensity}`}>
          {activity.intensity}
        </span>
      </div>

      <div className="activity-details">
        <div className="detail-item">
          <span className="label">Duration:</span>
          <span className="value">{activity.duration} min</span>
        </div>
        <div className="detail-item">
          <span className="label">Date:</span>
          <span className="value">{new Date(activity.date).toLocaleDateString()}</span>
        </div>
        {activity.caloriesBurned && (
          <div className="detail-item">
            <span className="label">Calories:</span>
            <span className="value">{activity.caloriesBurned} kcal</span>
          </div>
        )}
        {activity.distance && (
          <div className="detail-item">
            <span className="label">Distance:</span>
            <span className="value">{activity.distance} km</span>
          </div>
        )}
      </div>

      {activity.notes && (
        <div className="activity-notes">
          <p>{activity.notes}</p>
        </div>
      )}

      <div className="activity-actions">
        {canEdit ? (
          <>
            <button onClick={() => setIsEditing(true)} className="btn-edit">
              Edit
            </button>
            <button onClick={() => setShowDeleteConfirm(true)} className="btn-delete">
              Delete
            </button>
          </>
        ) : (
          <p className="edit-restriction">
            Cannot edit activities older than 24 hours
          </p>
        )}
      </div>

      {showDeleteConfirm && (
        <div className="delete-confirm">
          <p>Are you sure you want to delete this activity?</p>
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
