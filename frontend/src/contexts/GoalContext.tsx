import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Goal, GoalStatus } from '../types';
import { goalService } from '../services';

interface GoalContextType {
  goals: Goal[];
  loading: boolean;
  error: string | null;
  fetchGoals: () => Promise<void>;
  fetchActiveGoals: () => Promise<void>;
  addGoal: (goal: Omit<Goal, 'id' | 'currentValue' | 'status' | 'createdAt' | 'updatedAt'>) => Promise<Goal>;
  updateGoal: (id: string, updates: Partial<Goal>) => Promise<Goal>;
  deleteGoal: (id: string) => Promise<void>;
  completeGoal: (id: string) => Promise<Goal>;
}

const GoalContext = createContext<GoalContextType | undefined>(undefined);

export const useGoals = () => {
  const context = useContext(GoalContext);
  if (!context) {
    throw new Error('useGoals must be used within a GoalProvider');
  }
  return context;
};

interface GoalProviderProps {
  children: ReactNode;
}

export const GoalProvider: React.FC<GoalProviderProps> = ({ children }) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGoals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await goalService.getAllGoals();
      setGoals(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch goals');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchActiveGoals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await goalService.getGoalsByStatus(GoalStatus.ACTIVE);
      setGoals(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch active goals');
    } finally {
      setLoading(false);
    }
  }, []);

  const addGoal = useCallback(async (goal: Omit<Goal, 'id' | 'currentValue' | 'status' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    setError(null);
    try {
      const newGoal = await goalService.createGoal(goal);
      setGoals(prev => [newGoal, ...prev]);
      return newGoal;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create goal');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateGoal = useCallback(async (id: string, updates: Partial<Goal>) => {
    setLoading(true);
    setError(null);
    try {
      const updatedGoal = await goalService.updateGoal(id, updates);
      setGoals(prev =>
        prev.map(goal => (goal.id === id ? updatedGoal : goal))
      );
      return updatedGoal;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update goal');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteGoal = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await goalService.deleteGoal(id);
      setGoals(prev => prev.filter(goal => goal.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete goal');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const completeGoal = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const completedGoal = await goalService.markGoalComplete(id);
      setGoals(prev =>
        prev.map(goal => (goal.id === id ? completedGoal : goal))
      );
      return completedGoal;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to complete goal');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const value: GoalContextType = {
    goals,
    loading,
    error,
    fetchGoals,
    fetchActiveGoals,
    addGoal,
    updateGoal,
    deleteGoal,
    completeGoal,
  };

  return <GoalContext.Provider value={value}>{children}</GoalContext.Provider>;
};
