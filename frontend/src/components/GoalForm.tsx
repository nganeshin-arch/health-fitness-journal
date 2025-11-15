import { useState, FormEvent } from 'react';
import { Goal, GoalType, ActivityType } from '../types';
import { useGoals } from '../contexts';
import './GoalForm.css';

interface GoalFormProps {
  goal?: Goal;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const GoalForm = ({ goal, onSuccess, onCancel }: GoalFormProps) => {
  const { addGoal, updateGoal } = useGoals();
  const [formData, setFormData] = useState({
    title: goal?.title || '',
    type: goal?.type || GoalType.TOTAL_DURATION,
    targetValue: goal?.targetValue || 0,
    unit: goal?.unit || 'minutes',
    targetDate: goal?.targetDate ? new Date(goal.targetDate).toISOString().split('T')[0] : '',
    relatedActivityTypes: goal?.relatedActivityTypes || [ActivityType.RUNNING],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (formData.targetValue <= 0) newErrors.targetValue = 'Target value must be positive';
    if (!formData.unit.trim()) newErrors.unit = 'Unit is required';
    if (!formData.targetDate) newErrors.targetDate = 'Target date is required';
    if (new Date(formData.targetDate) <= new Date()) {
      newErrors.targetDate = 'Target date must be in the future';
    }
    if (formData.relatedActivityTypes.length === 0) {
      newErrors.relatedActivityTypes = 'Select at least one activity type';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    setSubmitting(true);
    try {
      const goalData = {
        ...formData,
        targetDate: new Date(formData.targetDate),
      };

      if (goal) {
        await updateGoal(goal.id, goalData);
      } else {
        await addGoal(goalData);
      }
      
      onSuccess?.();
    } catch (error) {
      setErrors({ submit: error instanceof Error ? error.message : 'Failed to save goal' });
    } finally {
      setSubmitting(false);
    }
  };

  const toggleActivityType = (type: ActivityType) => {
    setFormData(prev => ({
      ...prev,
      relatedActivityTypes: prev.relatedActivityTypes.includes(type)
        ? prev.relatedActivityTypes.filter(t => t !== type)
        : [...prev.relatedActivityTypes, type]
    }));
  };

  return (
    <form className="goal-form" onSubmit={handleSubmit}>
      <h3>{goal ? 'Edit Goal' : 'Create New Goal'}</h3>
      
      <div className="form-group">
        <label htmlFor="title">Goal Title *</label>
        <input
          id="title"
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="type">Goal Type *</label>
        <select
          id="type"
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value as GoalType })}
        >
          {Object.values(GoalType).map(type => (
            <option key={type} value={type}>
              {type.replace('_', ' ').charAt(0).toUpperCase() + type.replace('_', ' ').slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="targetValue">Target Value *</label>
          <input
            id="targetValue"
            type="number"
            value={formData.targetValue}
            onChange={(e) => setFormData({ ...formData, targetValue: Number(e.target.value) })}
          />
          {errors.targetValue && <span className="error">{errors.targetValue}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="unit">Unit *</label>
          <input
            id="unit"
            type="text"
            value={formData.unit}
            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
          />
          {errors.unit && <span className="error">{errors.unit}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="targetDate">Target Date *</label>
        <input
          id="targetDate"
          type="date"
          value={formData.targetDate}
          onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
        />
        {errors.targetDate && <span className="error">{errors.targetDate}</span>}
      </div>

      <div className="form-group">
        <label>Related Activity Types *</label>
        <div className="checkbox-group">
          {Object.values(ActivityType).map(type => (
            <label key={type} className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.relatedActivityTypes.includes(type)}
                onChange={() => toggleActivityType(type)}
              />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </label>
          ))}
        </div>
        {errors.relatedActivityTypes && <span className="error">{errors.relatedActivityTypes}</span>}
      </div>

      {errors.submit && <div className="error">{errors.submit}</div>}

      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : goal ? 'Update' : 'Create'}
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
