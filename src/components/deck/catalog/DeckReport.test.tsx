import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { subDays } from 'date-fns';
import DeckReport from './DeckReport';
import { useStore } from '../../../store/useStore';
import { EffortLevel, Task } from '../../../types';

const today = Date.now();
const tasks: Task[] = [
  { id: 'a', title: 'Regar', level: EffortLevel.LOW, recurrenceUnit: 'days', isCompleted: true, lastCompletedAt: today },
  { id: 'b', title: 'Lixo', level: EffortLevel.LOW, recurrenceUnit: 'weeks' },
  { id: 'c', title: 'Faxina', level: EffortLevel.HIGH, recurrenceUnit: 'none', isCompleted: true, lastCompletedAt: today },
  { id: 'd', title: 'Armário', level: EffortLevel.HIGH, recurrenceUnit: 'none', isCompleted: true, lastCompletedAt: subDays(new Date(), 2).getTime() },
];

const legendCount = (label: string) =>
  screen.getAllByText(label).map((el) => el.closest('li')).find(Boolean)?.querySelector('b')?.textContent;

describe('DeckReport', () => {
  beforeEach(() => {
    useStore.setState({ tasks, currentStreak: 3, bestStreak: 5 });
  });

  it('shows the cards done today with their level and recurrence', () => {
    render(<DeckReport />);

    expect(screen.getByText('cartas feitas')).toBeInTheDocument();
    const cards = screen.getAllByTestId('today-card');
    expect(cards).toHaveLength(2);
    expect(cards.map((card) => card.textContent?.trim())).toEqual(
      expect.arrayContaining(['RegarEnergia baixa · Todo dia', 'FaxinaEnergia alta · Uma vez']),
    );
    expect(screen.queryByText('Armário')).not.toBeInTheDocument();
    expect(legendCount('Baixa')).toBe('1');
    expect(legendCount('Alta')).toBe('1');
    expect(legendCount('Média')).toBeUndefined();
  });

  it('shows the daily ideal beside "Hoje", and a check once today got there', () => {
    useStore.setState({ tasks: tasks.map((task) => ({ ...task, isCompleted: false, lastCompletedAt: undefined })) });
    const { unmount } = render(<DeckReport />);
    // Every day + every week ≈ 1.1 a day
    expect(screen.getByTestId('ideal-tag')).toHaveTextContent('Ideal: 1 por dia');
    unmount();

    useStore.setState({ tasks });
    render(<DeckReport />);
    expect(screen.getByTestId('ideal-tag')).toHaveTextContent('Tudo em dia');
  });

  it('leaves the ideal out when no card comes back', () => {
    useStore.setState({ tasks: tasks.filter((task) => task.recurrenceUnit === 'none') });
    render(<DeckReport />);
    expect(screen.queryByTestId('ideal-tag')).not.toBeInTheDocument();
  });

  it('undoes a card done today', () => {
    render(<DeckReport />);

    fireEvent.click(screen.getByRole('button', { name: 'Desfazer: Regar' }));

    expect(useStore.getState().tasks.find((t) => t.id === 'a')).toMatchObject({ isCompleted: false, lastCompletedAt: undefined });
    expect(screen.getAllByTestId('today-card')).toHaveLength(1);
    expect(screen.queryByText('Regar')).not.toBeInTheDocument();
  });

  it('lists five cards and the rest on "Ver mais", where every card can be undone', () => {
    const many = Array.from({ length: 7 }, (_, i): Task => ({
      id: `m${i}`, title: `Carta ${i}`, level: EffortLevel.MEDIUM, isCompleted: true, lastCompletedAt: today - i,
    }));
    useStore.setState({ tasks: many });
    render(<DeckReport />);

    expect(screen.getAllByTestId('today-card')).toHaveLength(5);
    fireEvent.click(screen.getByRole('button', { name: 'Ver mais 2' }));
    expect(screen.getAllByTestId('today-card')).toHaveLength(7);

    fireEvent.click(screen.getByRole('button', { name: 'Desfazer: Carta 6' }));
    expect(useStore.getState().tasks.find((t) => t.id === 'm6')?.isCompleted).toBe(false);

    fireEvent.click(screen.getByRole('button', { name: 'Ver menos' }));
    expect(screen.getAllByTestId('today-card')).toHaveLength(5);
  });

  it('says when nothing was done today', () => {
    useStore.setState({ tasks: [tasks[1]] });
    render(<DeckReport />);

    expect(screen.getByText('Nenhuma carta feita hoje.')).toBeInTheDocument();
    expect(screen.queryByTestId('today-card')).not.toBeInTheDocument();
  });

  it('shows the current and best streak and how far the best is', () => {
    render(<DeckReport />);

    expect(screen.getByText('Faltam 2 dias para igualar a melhor.')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '3 dias' })).toBeInTheDocument();
  });

  it('says when the current streak is the best', () => {
    useStore.setState({ currentStreak: 5, bestStreak: 5 });
    render(<DeckReport />);

    expect(screen.getByText('A sequência atual é a melhor.')).toBeInTheDocument();
  });

  it('shows how full each deck is', () => {
    render(<DeckReport />);

    expect(screen.getByText('1 no monte · 1 feita')).toBeInTheDocument();
    expect(screen.getByText('0 no monte · 2 feitas')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '2 de 2 feitas' })).toBeInTheDocument();
  });

  it('asks for tasks when the catalog is empty', () => {
    useStore.setState({ tasks: [] });
    render(<DeckReport />);

    expect(screen.getByText('Sem dados para relatar.')).toBeInTheDocument();
  });
});
