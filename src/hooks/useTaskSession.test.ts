import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTaskSession } from './useTaskSession';
import { useStore } from '../store/useStore';
import { getTasksForLevel, pickRandomTask } from '../utils/taskUtils';
import { Task, EffortLevel } from '../types';

vi.mock('../store/useStore');
vi.mock('../utils/taskUtils');

const task = (id: string): Task => ({ id, title: `Task ${id}`, level: EffortLevel.LOW, recurrenceUnit: 'none' });

describe('useTaskSession', () => {
  const setCurrentTask = vi.fn();
  const tasks = [task('1'), task('2'), task('3')];

  const mockStore = (currentTask: Task | null) =>
    (useStore as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      tasks, selectedLevel: EffortLevel.LOW, currentTask, setCurrentTask,
    });

  beforeEach(() => {
    vi.clearAllMocks();
    mockStore(tasks[0]);
    (getTasksForLevel as ReturnType<typeof vi.fn>).mockReturnValue(tasks);
    (pickRandomTask as ReturnType<typeof vi.fn>).mockImplementation((list: Task[]) => list[0] ?? null);
  });

  it('draws a card not seen yet', () => {
    const { result } = renderHook(() => useTaskSession());

    act(() => result.current.refreshTask());

    expect(getTasksForLevel).toHaveBeenCalledWith(tasks, EffortLevel.LOW);
    expect(setCurrentTask).toHaveBeenCalledWith(tasks[1]);
  });

  it('goes round again once every card was seen, without repeating the open one', () => {
    const { result, rerender } = renderHook(() => useTaskSession());

    act(() => result.current.refreshTask());
    mockStore(tasks[1]);
    rerender();
    act(() => result.current.refreshTask());
    mockStore(tasks[2]);
    rerender();
    act(() => result.current.refreshTask());

    expect(setCurrentTask).toHaveBeenLastCalledWith(tasks[0]);
  });

  it('counts the cards seen and says when the whole deck was seen', () => {
    const { result, rerender } = renderHook(() => useTaskSession());
    expect(result.current).toMatchObject({ seen: 1, total: 3, allSeen: false });

    act(() => result.current.refreshTask());
    mockStore(tasks[1]);
    rerender();
    expect(result.current).toMatchObject({ seen: 2, allSeen: false });

    act(() => result.current.refreshTask());
    mockStore(tasks[2]);
    rerender();
    expect(result.current).toMatchObject({ seen: 3, allSeen: true });

    // The next draw starts a new round from one.
    act(() => result.current.refreshTask());
    mockStore(tasks[0]);
    rerender();
    expect(result.current).toMatchObject({ seen: 1, allSeen: false });
  });

  it('does nothing without a level', () => {
    (useStore as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      tasks, selectedLevel: null, currentTask: null, setCurrentTask,
    });
    const { result } = renderHook(() => useTaskSession());

    act(() => result.current.refreshTask());

    expect(setCurrentTask).not.toHaveBeenCalled();
  });
});
