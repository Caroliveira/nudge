import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { subDays } from 'date-fns';
import SuggestionsSheet from './SuggestionsSheet';
import { useStore } from '../../store/useStore';
import { EffortLevel, Task } from '../../types';

const ago = (days: number) => subDays(new Date(), days).getTime();
const card = (id: string, title: string, interval: number, daysAgo: number): Task => ({
  id, title, level: EffortLevel.MEDIUM, recurrenceUnit: 'weeks', recurrenceInterval: interval, lastCompletedAt: ago(daysAgo),
});
const tasks = [
  card('roupa', 'Trocar a roupa de cama', 1, 20),
  card('faxina', 'Faxina no banheiro', 2, 35),
  card('adubo', 'Adubar as plantas', 2, 30),
  card('fogao', 'Limpar o fogão', 1, 15),
];

const titles = () => screen.getAllByTestId('suggested-card').map((li) => li.querySelector('.truncate')?.textContent);

describe('SuggestionsSheet', () => {
  beforeEach(() => {
    useStore.setState({ tasks, suggestionSkips: undefined, currentStreak: 0, bestStreak: 0, streakLastUpdatedAt: undefined });
  });

  it('lists up to 3 cards, the most overdue first, with how long since each was done', () => {
    render(<SuggestionsSheet open onClose={() => {}} />);
    expect(screen.getByRole('dialog', { name: 'Sugeridas do dia' })).toBeInTheDocument();
    expect(titles()).toEqual(['Trocar a roupa de cama', 'Faxina no banheiro', 'Adubar as plantas']);
    expect(screen.getByText('há 20 dias')).toBeInTheDocument();
  });

  it('swaps a card for the next in line, and keeps it out of the suggestions for today', async () => {
    render(<SuggestionsSheet open onClose={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Outra sugestão no lugar de Faxina no banheiro' }));

    // The next one takes the place of the card swapped out.
    await waitFor(() => expect(titles()).toEqual(['Trocar a roupa de cama', 'Limpar o fogão', 'Adubar as plantas']));
    expect(useStore.getState().suggestionSkips?.ids).toEqual(['faxina']);

    fireEvent.click(screen.getByRole('button', { name: 'Outra sugestão no lugar de Adubar as plantas' }));
    await waitFor(() => expect(titles()).toEqual(['Trocar a roupa de cama', 'Limpar o fogão']));
    expect(screen.getByText('Não há mais cartas na fila.')).toBeInTheDocument();
  });

  it('marks a card done there; it stays with its check so it can be undone', () => {
    render(<SuggestionsSheet open onClose={() => {}} />);
    const first = screen.getAllByTestId('suggested-card')[0];
    fireEvent.click(within(first).getByRole('button', { name: 'Concluir: Trocar a roupa de cama' }));

    expect(useStore.getState().tasks.find((task) => task.id === 'roupa')?.isCompleted).toBe(true);
    expect(useStore.getState().currentStreak).toBe(1);
    expect(titles()[0]).toBe('Trocar a roupa de cama');
    expect(screen.getByText('há 20 dias')).toBeInTheDocument();

    fireEvent.click(within(first).getByRole('button', { name: 'Desfazer: Trocar a roupa de cama' }));
    expect(useStore.getState().tasks.find((task) => task.id === 'roupa')).toMatchObject({ isCompleted: false, lastCompletedAt: tasks[0].lastCompletedAt });
  });

  it('says "há 1 dia" for a daily card done yesterday and "nunca feita" for one never done', () => {
    useStore.setState({ tasks: [
      { id: 'ontem', title: 'Regar', level: EffortLevel.LOW, recurrenceUnit: 'days', recurrenceInterval: 1, lastCompletedAt: ago(1) },
      { id: 'nova', title: 'Meditar', level: EffortLevel.LOW, recurrenceUnit: 'days', recurrenceInterval: 1 },
    ] });
    render(<SuggestionsSheet open onClose={() => {}} />);
    expect(screen.getByText('há 1 dia')).toBeInTheDocument();
    expect(screen.getByText('nunca feita')).toBeInTheDocument();
  });
});
