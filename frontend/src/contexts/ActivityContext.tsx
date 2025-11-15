import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Activity, ActivityType } from '../types';
import { activityService } from '../services';

interface ActivityContextType {
  activities: Activity[];
  loading: boolean;
  error: string | null;
  fetchActivities: () => Promise<void>;
  fetchActivitiesByType: (type: ActivityType) => Promise<void>;
  fetchActivitiesByDateRange: (startDate: Date, endDate: Date) => Promise<void>;
  addActivity: (activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Activity>;
  updateActivity: (id: string, updates: Partial<Activity>) => Promise<Activity>;
  deleteActivity: (id: string) => Promise<void>;
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export const useActivities = () => {
  const context = useContext(ActivityContext);
  if (!context) {
    throw new Error('useActivities must be used within an ActivityProvider');
  }
  return context;
};

interface ActivityProviderProps {
  children: ReactNode;
}

export const ActivityProvider: React.FC<ActivityProviderProps> = ({ children }) => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchActivities = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await activityService.getAllActivities();
      setActivities(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch activities');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchActivitiesByType = useCallback(async (type: ActivityType) => {
    setLoading(true);
    setError(null);
    try {
      const data = await activityService.getActivitiesByType(type);
      setActivities(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch activities');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchActivitiesByDateRange = useCallback(async (startDate: Date, endDate: Date) => {
    setLoading(true);
    setError(null);
    try {
      const data = await activityService.getActivitiesByDateRange(startDate, endDate);
      setActivities(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch activities');
    } finally {
      setLoading(false);
    }
  }, []);

  const addActivity = useCallback(async (activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    setError(null);
    try {
      const newActivity = await activityService.createActivity(activity);
      setActivities(prev => [newActivity, ...prev]);
      return newActivity;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create activity');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateActivity = useCallback(async (id: string, updates: Partial<Activity>) => {
    setLoading(true);
    setError(null);
    try {
      const updatedActivity = await activityService.updateActivity(id, updates);
      setActivities(prev =>
        prev.map(activity => (activity.id === id ? updatedActivity : activity))
      );
      return updatedActivity;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update activity');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteActivity = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await activityService.deleteActivity(id);
      setActivities(prev => prev.filter(activity => activity.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete activity');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const value: ActivityContextType = {
    activities,
    loading,
    error,
    fetchActivities,
    fetchActivitiesByType,
    fetchActivitiesByDateRange,
    addActivity,
    updateActivity,
    deleteActivity,
  };

  return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>;
};
