import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import TaskPage from './TaskPage';
import { useStore } from '../store/useStore';
import { EffortLevel, Task } from '../types';

const markTaskDone = vi.fn(() => ({ levelCleared: false }));

vi.mock('../hooks/useTaskActions', () => ({
  useTaskActions: () => ({ markTaskDone, backToSelection: vi.fn() }),
}));

vi.mock('../hooks/useTaskSession', () => ({
  useTaskSession: () => ({ isExhausted: false, refreshTask: vi.fn(), resetLevel: vi.fn() }),
}));

vi.mock('../hooks/useTaskAvailability', () => ({
  useTaskAvailability: () => ({ availableCounts: { LOW: 2, MEDIUM: 0, HIGH: 0 } }),
}));

vi.mock('../components/CompletionFeedback', () => ({
  default: () => <div>Nice!</div>,
}));

const task: Task = {
  id: 't1',
  title: 'Water plants',
  level: EffortLevel.LOW,
  recurrenceUnit: 'none',
};

describe('TaskPage', () => {
  beforeEach(() => {
    markTaskDone.mockClear();
    useStore.setState({
      tasks: [task, { ...task, id: 't2', title: 'Other' }],
      currentTask: task,
      selectedLevel: EffortLevel.LOW,
    });
  });

  it('completes the task only once when "Mark as complete" is clicked repeatedly', () => {
    render(
      <MemoryRouter>
        <TaskPage />
      </MemoryRouter>,
    );
    const button = screen.getByRole('button', { name: 'Mark as complete' });

    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    expect(markTaskDone).toHaveBeenCalledTimes(1);
    expect(button).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Something else' })).toBeDisabled();
    expect(screen.getByText('Nice!')).toBeInTheDocument();
  });
});
