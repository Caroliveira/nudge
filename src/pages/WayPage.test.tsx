import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import WayPage from './WayPage';
import { useStore } from '../store/useStore';
import { EffortLevel, Task } from '../types';

const renderWay = (id: string) =>
  render(
    <MemoryRouter initialEntries={[`/ways/${id}`]}>
      <Routes>
        <Route path="/ways/:id" element={<WayPage />} />
        <Route path="/" element={<p>Início</p>} />
      </Routes>
    </MemoryRouter>,
  );

const dishes: Task = { id: 'mine', title: 'Lavar a louça', level: EffortLevel.MEDIUM, recurrenceUnit: 'none' };

describe('WayPage', () => {
  beforeEach(() => {
    useStore.setState({ tasks: [] });
  });

  it('shows the cards by energy, all chosen, with how often they come back', () => {
    renderWay('home');

    expect(screen.getByRole('heading', { level: 1, name: 'A casa em dia' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Baixa' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Média' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Alta' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Lavar a louça/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /Lavar a louça/ })).toHaveTextContent('Todo dia');
    expect(screen.getByText(/Ponha a frequência real/)).toBeInTheDocument();
    expect(screen.queryByText('Como eu uso')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pôr 9 cartas nos montes' })).toBeEnabled();
  });

  it('puts only the chosen cards in their decks and goes home', () => {
    renderWay('home');

    fireEvent.click(screen.getByRole('button', { name: /Regar as plantas/ }));
    expect(screen.getByRole('button', { name: /Regar as plantas/ })).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'Pôr 8 cartas nos montes' }));

    const { tasks } = useStore.getState();
    expect(tasks).toHaveLength(8);
    expect(tasks.map((task) => task.title)).not.toContain('Regar as plantas');
    expect(tasks.find((task) => task.title === 'Faxina no banheiro')).toMatchObject({
      level: EffortLevel.HIGH, recurrenceUnit: 'weeks', recurrenceInterval: 1, isCompleted: false,
    });
    expect(screen.getByText('Início')).toBeInTheDocument();
  });

  it('leaves out a card already in the deck', () => {
    useStore.setState({ tasks: [dishes] });
    renderWay('home');

    expect(screen.getByRole('button', { name: /Lavar a louça/ })).toBeDisabled();
    expect(screen.getByText('já está no baralho')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Pôr 8 cartas nos montes' }));

    expect(useStore.getState().tasks.filter((task) => task.title === 'Lavar a louça')).toEqual([dishes]);
  });

  it('shows the badge only on the way the creator uses', () => {
    renderWay('steps');
    expect(screen.getByText('Como eu uso')).toBeInTheDocument();
    expect(screen.getByText(/É assim que eu uso o Nudge/)).toBeInTheDocument();
  });

  it('cannot put in zero cards', () => {
    renderWay('steps');
    for (const button of screen.getAllByRole('button', { pressed: true })) fireEvent.click(button);

    expect(screen.getByRole('button', { name: 'Nenhuma carta escolhida' })).toBeDisabled();
  });

  it('an unknown way is not found', () => {
    renderWay('nope');
    expect(screen.getByRole('heading', { name: /não encontrada/ })).toBeInTheDocument();
  });
});
