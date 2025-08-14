import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Exercise {
  name: string;
  equipment: string;
  difficulty: string;
  instructions: string;
  gifUrl: string;
  targetMuscles: string[];
  youtubeUrl?: string;
}

export interface CustomExercise extends Exercise {
  id: string;
  icon: string;
  color: string;
  sets: number;
  reps: number;
  weight?: number;
  restTime: number;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  date: string;
  exercises: CustomExercise[];
  duration: number;
  intensity: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  notes?: string;
  completed: boolean;
  color: string;
  icon: string;
}

interface WorkoutContextType {
  workouts: Workout[];
  customExercises: CustomExercise[];
  addWorkout: (workout: Omit<Workout, 'id'>) => void;
  updateWorkout: (id: string, workout: Partial<Workout>) => void;
  deleteWorkout: (id: string) => void;
  addCustomExercise: (exercise: Omit<CustomExercise, 'id'>) => void;
  updateCustomExercise: (id: string, exercise: Partial<CustomExercise>) => void;
  deleteCustomExercise: (id: string) => void;
  getWorkoutsByDate: (date: string) => Workout[];
  getWorkoutStats: () => {
    totalWorkouts: number;
    totalDuration: number;
    averageDuration: number;
    workoutStreak: number;
    favoriteExercises: string[];
  };
}

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error('useWorkout must be used within a WorkoutProvider');
  }
  return context;
};

export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [customExercises, setCustomExercises] = useState<CustomExercise[]>([]);

  // Load data from AsyncStorage on mount
  useEffect(() => {
    loadWorkoutData();
  }, []);

  const loadWorkoutData = async () => {
    try {
      const storedWorkouts = await AsyncStorage.getItem('workouts');
      const storedCustomExercises = await AsyncStorage.getItem('customExercises');
      
      if (storedWorkouts) {
        setWorkouts(JSON.parse(storedWorkouts));
      }
      if (storedCustomExercises) {
        setCustomExercises(JSON.parse(storedCustomExercises));
      }
    } catch (error) {
      console.error('Error loading workout data:', error);
    }
  };

  const saveWorkoutData = async (newWorkouts: Workout[], newCustomExercises: CustomExercise[]) => {
    try {
      await AsyncStorage.setItem('workouts', JSON.stringify(newWorkouts));
      await AsyncStorage.setItem('customExercises', JSON.stringify(newCustomExercises));
    } catch (error) {
      console.error('Error saving workout data:', error);
    }
  };

  const addWorkout = (workout: Omit<Workout, 'id'>) => {
    const newWorkout: Workout = {
      ...workout,
      id: Date.now().toString(),
    };
    const newWorkouts = [...workouts, newWorkout];
    setWorkouts(newWorkouts);
    saveWorkoutData(newWorkouts, customExercises);
  };

  const updateWorkout = (id: string, workout: Partial<Workout>) => {
    const newWorkouts = workouts.map(w => 
      w.id === id ? { ...w, ...workout } : w
    );
    setWorkouts(newWorkouts);
    saveWorkoutData(newWorkouts, customExercises);
  };

  const deleteWorkout = (id: string) => {
    const newWorkouts = workouts.filter(w => w.id !== id);
    setWorkouts(newWorkouts);
    saveWorkoutData(newWorkouts, customExercises);
  };

  const addCustomExercise = (exercise: Omit<CustomExercise, 'id'>) => {
    const newExercise: CustomExercise = {
      ...exercise,
      id: Date.now().toString(),
    };
    const newCustomExercises = [...customExercises, newExercise];
    setCustomExercises(newCustomExercises);
    saveWorkoutData(workouts, newCustomExercises);
  };

  const updateCustomExercise = (id: string, exercise: Partial<CustomExercise>) => {
    const newCustomExercises = customExercises.map(e => 
      e.id === id ? { ...e, ...exercise } : e
    );
    setCustomExercises(newCustomExercises);
    saveWorkoutData(workouts, newCustomExercises);
  };

  const deleteCustomExercise = (id: string) => {
    const newCustomExercises = customExercises.filter(e => e.id !== id);
    setCustomExercises(newCustomExercises);
    saveWorkoutData(workouts, newCustomExercises);
  };

  const getWorkoutsByDate = (date: string) => {
    return workouts.filter(w => w.date === date);
  };

  const getWorkoutStats = () => {
    const totalWorkouts = workouts.length;
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
    const averageDuration = totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0;
    
    // Calculate workout streak
    let workoutStreak = 0;
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateString = checkDate.toISOString().split('T')[0];
      const hasWorkout = workouts.some(w => w.date === dateString);
      if (hasWorkout) {
        workoutStreak++;
      } else {
        break;
      }
    }

    // Get favorite exercises
    const exerciseCounts: { [key: string]: number } = {};
    workouts.forEach(workout => {
      workout.exercises.forEach(exercise => {
        exerciseCounts[exercise.name] = (exerciseCounts[exercise.name] || 0) + 1;
      });
    });
    
    const favoriteExercises = Object.entries(exerciseCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([name]) => name);

    return {
      totalWorkouts,
      totalDuration,
      averageDuration,
      workoutStreak,
      favoriteExercises,
    };
  };

  const value: WorkoutContextType = {
    workouts,
    customExercises,
    addWorkout,
    updateWorkout,
    deleteWorkout,
    addCustomExercise,
    updateCustomExercise,
    deleteCustomExercise,
    getWorkoutsByDate,
    getWorkoutStats,
  };

  return (
    <WorkoutContext.Provider value={value}>
      {children}
    </WorkoutContext.Provider>
  );
};
