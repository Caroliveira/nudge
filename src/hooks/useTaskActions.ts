import { useStore } from '../store/useStore';
import { isTaskAvailable, calculateTaskCompletion, putTaskBack } from '../utils/taskUtils';

export function useTaskActions() {
  const {
    tasks,
    selectedLevel,
    currentTask,
    updateTask,
    recordTaskCompletion,
    undoTaskCompletion,
  } = useStore();

  const toggleTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      const updated = calculateTaskCompletion(task, !task.isCompleted);
      updateTask(id, updated);
      if (updated.isCompleted && updated.lastCompletedAt) {
        recordTaskCompletion(updated.lastCompletedAt);
      } else if (!updated.isCompleted) {
        undoTaskCompletion();
      }
    }
  };

  const markTaskDone = () => {
    if (currentTask && selectedLevel) {
      const updated = calculateTaskCompletion(currentTask, true);

      updateTask(currentTask.id, updated);
      if (updated.lastCompletedAt) {
        recordTaskCompletion(updated.lastCompletedAt);
      }

      const freshTasks = useStore.getState().tasks;
      const now = new Date();

      const remainingInLevel = freshTasks.filter(t =>
        t.id !== currentTask.id &&
        t.level === selectedLevel &&
        isTaskAvailable(t, now)
      ).length;

      return { levelCleared: remainingInLevel === 0 };
    }
    return { levelCleared: false };
  };

  // A card done earlier (waiting to come back, or a one-time card out of play) goes back in its deck now.
  // The last time it was done stays, and so does that day in the streak.
  const restoreTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) updateTask(id, putTaskBack(task));
  };

  // A card done on an earlier day, done again today: the earlier time stays (undoing today brings it back),
  // and the card returns counting from today.
  const doAgain = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    const updated = calculateTaskCompletion(task, true);
    updateTask(id, updated);
    if (updated.lastCompletedAt) recordTaskCompletion(updated.lastCompletedAt);
  };

  return {
    markTaskDone,
    toggleTask,
    restoreTask,
    doAgain
  };
}
