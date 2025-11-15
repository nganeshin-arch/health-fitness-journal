import { useState, useEffect } from 'react';
import { ActivityType } from '../types';
import { useActivities } from '../contexts';
import './ActivityFilters.css';

export const ActivityFilters = () => {
  const { fetchActivities, fetchActivitiesByType, fetchActivitiesByDateRange } = useActivities();
  const [selectedType, setSelectedType] = useState<ActivityType | ''>('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      applyFilters();
    }, 2000);

    return () => clearTimeout(timer);
  }, [selectedType, startDate, endDate]);

  const applyFilters = () => {
    if (startDate && endDate) {
      fetchActivitiesByDateRange(new Date(startDate), new Date(endDate));
    } else if (selectedType) {
      fetchActivitiesByType(selectedType);
    } else {
      fetchActivities();
    }
  };

  const clearFilters = () => {
    setSelectedType('');
    setStartDate('');
    setEndDate('');
    fetchActivities();
  };

  return (
    <div className="activity-filters">
      <div className="filter-group">
        <label htmlFor="type-filter">Activity Type</label>
        <select
          id="type-filter"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value as ActivityType | '')}
        >
          <option value="">All Types</option>
          {Object.values(ActivityType).map(type => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="start-date">Start Date</label>
        <input
          id="start-date"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="end-date">End Date</label>
        <input
          id="end-date"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      <button onClick={clearFilters} className="btn-clear">
        Clear Filters
      </button>
    </div>
  );
};
