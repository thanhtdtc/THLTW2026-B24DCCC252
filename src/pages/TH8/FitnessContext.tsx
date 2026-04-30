import React, { createContext, useState, ReactNode } from 'react';
import { Workout, HealthMetric, Goal, Exercise, initialWorkouts, initialMetrics, initialGoals, initialExercises } from './data';

interface FitnessContextType {
  workouts: Workout[]; setWorkouts: React.Dispatch<React.SetStateAction<Workout[]>>;
  metrics: HealthMetric[]; setMetrics: React.Dispatch<React.SetStateAction<HealthMetric[]>>;
  goals: Goal[]; setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  exercises: Exercise[]; setExercises: React.Dispatch<React.SetStateAction<Exercise[]>>;
}

export const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export const FitnessProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);
  const [metrics, setMetrics] = useState<HealthMetric[]>(initialMetrics);
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [exercises, setExercises] = useState<Exercise[]>(initialExercises);

  return (
    <FitnessContext.Provider value={{ workouts, setWorkouts, metrics, setMetrics, goals, setGoals, exercises, setExercises }}>
      {children}
    </FitnessContext.Provider>
  );
};