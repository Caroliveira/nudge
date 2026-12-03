import { useState, useEffect, useCallback } from 'react';
import { useStore } from '../store/useStore';
import { getTasksForLevel, pickRandomTask } from '../utils/taskUtils';

/**
 * "Outra" while a card is open: draws a card not seen yet in this deck. `seen` of `total` says how far
 * through the deck the person is; once every card was seen (`allSeen`), the next draw starts a new round,
 * never repeating the card on the table.
 */
export function useTaskSession() {
  const { tasks, selectedLevel, currentTask, setCurrentTask } = useStore();
  const [seenTaskIds, setSeenTaskIds] = useState<string[]>([]);

  useEffect(() => {
    if (currentTask && seenTaskIds.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSeenTaskIds([currentTask.id]);
    }
  }, [currentTask, seenTaskIds.length]);

  const deck = selectedLevel ? getTasksForLevel(tasks, selectedLevel) : [];
  const total = deck.length;
  const seen = Math.max(1, Math.min(total, deck.filter((t) => seenTaskIds.includes(t.id)).length));
  const allSeen = total > 1 && seen >= total;

  const refreshTask = useCallback(() => {
    if (!selectedLevel) return;

    const allTasksForLevel = getTasksForLevel(tasks, selectedLevel);
    const unseen = allTasksForLevel.filter((t) => !seenTaskIds.includes(t.id));
    const picked = pickRandomTask(unseen);
    if (picked) {
      setCurrentTask(picked);
      setSeenTaskIds((prev) => [...prev, picked.id]);
      return;
    }

    // A new round: the count starts again from this card.
    const again = pickRandomTask(allTasksForLevel.filter((t) => t.id !== currentTask?.id));
    if (again) {
      setCurrentTask(again);
      setSeenTaskIds([again.id]);
    }
  }, [selectedLevel, tasks, seenTaskIds, currentTask, setCurrentTask]);

  return { refreshTask, seen, total, allSeen };
}
