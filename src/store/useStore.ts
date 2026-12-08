import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { differenceInCalendarDays, isSameDay, startOfDay, subDays } from 'date-fns';
import { StoreState } from '../types';
import { STORAGE_KEY } from '../constants';


export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      tasks: [],
      currentTask: null,
      selectedLevel: null,
      currentStreak: 0,
      bestStreak: 0,
      streakLastUpdatedAt: undefined,
      homeView: 'both',

      setTasks: (tasks) => set({ tasks }),
      resetAll: () => set({
        tasks: [], currentTask: null, selectedLevel: null, currentStreak: 0, bestStreak: 0,
        streakLastUpdatedAt: undefined, streakBeforeToday: undefined, suggestionSkips: undefined, homeView: 'both',
      }),
      setCurrentTask: (currentTask) => set({ currentTask }),
      setHomeView: (homeView) => set({ homeView }),
      skipSuggestion: (id, now = Date.now()) => set((state) => {
        const day = startOfDay(now).getTime();
        const ids = state.suggestionSkips?.day === day ? state.suggestionSkips.ids : [];
        return { suggestionSkips: { day, ids: ids.includes(id) ? ids : [...ids, id] } };
      }),
      setSelectedLevel: (selectedLevel) => set({ selectedLevel }),
      setBestStreak: (bestStreak) => set({ bestStreak }),
      recordTaskCompletion: (completedAt = Date.now()) => set((state) => {
        const previousUpdate = state.streakLastUpdatedAt;

        if (previousUpdate && isSameDay(previousUpdate, completedAt)) {
          return state.currentStreak > state.bestStreak
            ? { bestStreak: state.currentStreak }
            : {};
        }

        const currentStreak = previousUpdate &&
          differenceInCalendarDays(completedAt, previousUpdate) === 1
          ? state.currentStreak + 1
          : 1;

        return {
          currentStreak,
          bestStreak: Math.max(state.bestStreak, currentStreak),
          streakLastUpdatedAt: completedAt,
          streakBeforeToday: {
            currentStreak: state.currentStreak,
            bestStreak: state.bestStreak,
            streakLastUpdatedAt: state.streakLastUpdatedAt,
          },
        };
      }),

      undoTaskCompletion: (now = Date.now()) => set((state) => {
        const updated = state.streakLastUpdatedAt;
        if (!updated || !isSameDay(updated, now)) return {};
        const stillDoneToday = state.tasks.some(
          (task) => task.lastCompletedAt !== undefined && isSameDay(task.lastCompletedAt, now),
        );
        if (stillDoneToday) return {};

        if (state.streakBeforeToday) {
          return { ...state.streakBeforeToday, streakBeforeToday: undefined };
        }
        // Saved before the snapshot existed: the best guess is one day less, ending yesterday.
        const currentStreak = Math.max(0, state.currentStreak - 1);
        return {
          currentStreak,
          streakLastUpdatedAt: currentStreak > 0 ? subDays(now, 1).getTime() : undefined,
        };
      }),

      addTask: (task) => set((state) => ({
        tasks: [task, ...state.tasks]
      })),

      addTasks: (tasks) => set((state) => ({
        tasks: [...tasks, ...state.tasks]
      })),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map((t) => {
          if (t.id !== id) return t;
          return { ...t, ...updates };
        })
      })),

      deleteTask: (id) => set((state) => {
        const newTasks = state.tasks.filter((t) => t.id !== id);
        if (state.currentTask?.id === id) return { tasks: newTasks, currentTask: null };
        return { tasks: newTasks };
      }),

      refreshRecurringTasks: () => set((state) => {
        const now = Date.now();
        const tasks = state.tasks.map((t) => {
          if (t.isCompleted && t.nextAvailableAt && now >= t.nextAvailableAt) {
            return { ...t, isCompleted: false, nextAvailableAt: undefined, beforeDone: undefined };
          }
          return t;
        });
        return { tasks };
      }),
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({
        tasks: state.tasks,
        currentTask: state.currentTask,
        selectedLevel: state.selectedLevel,
        currentStreak: state.currentStreak,
        bestStreak: state.bestStreak,
        streakLastUpdatedAt: state.streakLastUpdatedAt,
        streakBeforeToday: state.streakBeforeToday,
        suggestionSkips: state.suggestionSkips,
        homeView: state.homeView,
      }),
    }
  )
);
