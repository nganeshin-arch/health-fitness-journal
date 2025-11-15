import { useState, FormEvent } from 'react';
import { Activity, ActivityType, IntensityLevel } from '../types';
import { useActivities } from '../contexts';
import './ActivityForm.css';

interface ActivityFormProps {
  activity?: Activity;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const ActivityForm = ({ activity, onSuccess, onCancel }: ActivityFormProps) => {
  const { addActivity, updateActivity } = useActivities();
  const [formData, setFormData] = useState({
    type: activity?.type || ActivityType.RUNNING,
    duration: activity?.duration || 0,
    intensity: activity?.intensity || IntensityLevel.MODERATE,
    date: activity?.date ? new Date(activity.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    notes: activity?.notes || '',
    caloriesBurned: activity?.caloriesBurned || 0,
    distance: activity?.distance || 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.type) newErrors.type = 'Activity type is required';
    if (formData.duration <= 0) newErrors.duration = 'Duration must be positive';
    if (!formData.intensity) newErrors.intensity = 'Intensity is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (formData.caloriesBurned < 0) newErrors.caloriesBurned = 'Calories must be non-negative';
    if (formData.distance < 0) newErrors.distance = 'Distance must be non-negative';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    setSubmitting(true);
    try {
      const activityData = {
        ...formData,
        date: new Date(formData.date),
        caloriesBurned: formData.caloriesBurned || undefined,
        distance: formData.distance || undefined,
      };

      if (activity) {
        await updateActivity(activity.id, activityData);
      } else {
        await addActivity(activityData);
      }
      
      onSuccess?.();
    } catch (error) {
      setErrors({ submit: error instanceof Error ? error.message : 'Failed to save activity' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="activity-form" onSubmit={handleSubmit}>
      <h3>{activity ? 'Edit Activity' : 'Log New Activity'}</h3>
      
      <div className="form-group">
        <label htmlFor="type">Activity Type *</label>
        <select
          id="type"
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value as ActivityType })}
        >
          {Object.values(ActivityType).map(type => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
        {errors.type && <span className="error">{errors.type}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="duration">Duration (minutes) *</label>
        <input
          id="duration"
          type="number"
          value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
        />
        {errors.duration && <span className="error">{errors.duration}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="intensity">Intensity *</label>
        <select
          id="intensity"
          value={formData.intensity}
          onChange={(e) => setFormData({ ...formData, intensity: e.target.value as IntensityLevel })}
        >
          {Object.values(IntensityLevel).map(level => (
            <option key={level} value={level}>
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </option>
          ))}
        </select>
        {errors.intensity && <span className="error">{errors.intensity}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="date">Date *</label>
        <input
          id="date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />
        {errors.date && <span className="error">{errors.date}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="caloriesBurned">Calories Burned</label>
        <input
          id="caloriesBurned"
          type="number"
          value={formData.caloriesBurned}
          onChange={(e) => setFormData({ ...formData, caloriesBurned: Number(e.target.value) })}
        />
        {errors.caloriesBurned && <span className="error">{errors.caloriesBurned}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="distance">Distance (km)</label>
        <input
          id="distance"
          type="number"
          step="0.1"
          value={formData.distance}
          onChange={(e) => setFormData({ ...formData, distance: Number(e.target.value) })}
        />
        {errors.distance && <span className="error">{errors.distance}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={3}
        />
      </div>

      {errors.submit && <div className="error">{errors.submit}</div>}

      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : activity ? 'Update' : 'Create'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
