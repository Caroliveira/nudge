import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { subDays, addDays } from 'date-fns';
import DeckHome from './DeckHome';
import { useStore } from '../../store/useStore';
import { EffortLevel, Task } from '../../types';

const water: Task = { id: 'low-1', title: 'Water plants', level: EffortLevel.LOW, recurrenceUnit: 'none' };
const trash: Task = { id: 'low-2', title: 'Take out the recycling', level: EffortLevel.LOW, recurrenceUnit: 'none' };
const bathroom: Task = { id: 'high-1', title: 'Clean the bathroom', level: EffortLevel.HIGH, recurrenceUnit: 'none' };

const renderHome = () =>
  render(
    <MemoryRouter>
      <DeckHome />
    </MemoryRouter>,
  );

const lowDeck = () => screen.getByRole('button', { name: /^Low, \d+ tasks? available$/ });

describe('DeckHome', () => {
  beforeEach(() => {
    useStore.setState({
      tasks: [water, trash, bathroom],
      currentTask: null,
      selectedLevel: null,
      uiVariant: 'deck',
    });
  });

  it('shows one deck per level, with empty levels disabled', () => {
    renderHome();

    expect(lowDeck()).toBeEnabled();
    expect(screen.getByRole('button', { name: 'High, 1 task available' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Medium, no tasks available' })).toBeDisabled();
    expect(screen.getByText('Medium · empty')).toBeInTheDocument();
    expect(screen.getByText('Done today: 0')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'What can you handle?' })).toBeInTheDocument();
  });

  it('draws a card from the chosen deck', async () => {
    renderHome();
    fireEvent.click(lowDeck());

    const title = await screen.findByRole('heading', { level: 2 });
    expect(['Water plants', 'Take out the recycling']).toContain(title.textContent);
    expect(screen.getByText('Low energy')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Another' })).toBeEnabled();
    expect(useStore.getState().selectedLevel).toBe(EffortLevel.LOW);
    expect(useStore.getState().currentTask?.title).toBe(title.textContent);
  });

  it('completes the card, puts it on the pile and goes back to the decks', async () => {
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: 'High, 1 task available' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Done' }));

    await waitFor(() => expect(screen.getByText('Done today: 1')).toBeInTheDocument());
    expect(screen.getAllByTestId('pile-card')).toHaveLength(1);
    expect(useStore.getState().tasks.find((t) => t.id === 'high-1')?.isCompleted).toBe(true);
    expect(useStore.getState().currentTask).toBeNull();
    expect(screen.getByRole('button', { name: 'High, no tasks available' })).toBeDisabled();
  });

  it('offers no "Another" when the deck has a single card', async () => {
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: 'High, 1 task available' }));

    expect(await screen.findByRole('button', { name: 'Done' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Another' })).not.toBeInTheDocument();
  });

  it('"Another" swaps the card, and offers to run the list again once all were seen', async () => {
    renderHome();
    fireEvent.click(lowDeck());
    const first = (await screen.findByRole('heading', { level: 2 })).textContent;

    fireEvent.click(screen.getByRole('button', { name: 'Another' }));
    await waitFor(() => expect(screen.getByRole('heading', { level: 2 }).textContent).not.toBe(first));
    // Clicks while a card is still turning are ignored; let it settle first.
    await new Promise((resolve) => setTimeout(resolve, 50));

    fireEvent.click(screen.getByRole('button', { name: 'Another' }));
    expect(await screen.findByText("You've seen all tasks for this level.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Run same list again' }));
    expect(await screen.findByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('"Back" puts the card away without completing it', async () => {
    renderHome();
    fireEvent.click(lowDeck());
    fireEvent.click(await screen.findByRole('button', { name: 'Back' }));

    expect(useStore.getState().currentTask).toBeNull();
    expect(useStore.getState().selectedLevel).toBeNull();
    expect(lowDeck()).toBeInTheDocument();
    expect(useStore.getState().tasks.every((t) => !t.isCompleted)).toBe(true);
  });

  it('reopens a task that was left open, face up', () => {
    useStore.setState({ currentTask: bathroom, selectedLevel: EffortLevel.HIGH });
    renderHome();

    expect(screen.getByRole('heading', { level: 2, name: 'Clean the bathroom' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Low,/ })).not.toBeInTheDocument();
  });

  it('only counts cards completed today in the pile, and says when everything is done', () => {
    const tomorrow = addDays(new Date(), 1).getTime();
    useStore.setState({
      tasks: [
        { ...water, isCompleted: true, lastCompletedAt: Date.now(), nextAvailableAt: tomorrow, recurrenceUnit: 'days', recurrenceInterval: 1 },
        { ...trash, isCompleted: true, lastCompletedAt: subDays(new Date(), 1).getTime() },
      ],
    });
    renderHome();

    expect(screen.getByText('Done today: 1')).toBeInTheDocument();
    expect(screen.getAllByTestId('pile-card')).toHaveLength(1);
    expect(screen.getByText('All done')).toBeInTheDocument();
    expect(screen.getByText('Your next set of tasks will be ready in 1 day.')).toBeInTheDocument();
  });
});
