import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { subDays, addDays } from 'date-fns';
import DeckHome from './DeckHome';
import { useStore } from '../../store/useStore';
import { EffortLevel, Task } from '../../types';

const water: Task = { id: 'low-1', title: 'Regar as plantas', level: EffortLevel.LOW, recurrenceUnit: 'none' };
const trash: Task = { id: 'low-2', title: 'Separar o lixo', level: EffortLevel.LOW, recurrenceUnit: 'none' };
const bathroom: Task = { id: 'high-1', title: 'Faxina no banheiro', level: EffortLevel.HIGH, recurrenceUnit: 'weeks', recurrenceInterval: 1 };

const renderHome = () =>
  render(
    <MemoryRouter>
      <DeckHome />
    </MemoryRouter>,
  );

const lowDeck = () => screen.getByRole('button', { name: /^Baixa, \d+ cartas?$/ });

describe('DeckHome', () => {
  beforeEach(() => {
    useStore.setState({ tasks: [water, trash, bathroom], currentTask: null, selectedLevel: null, homeView: 'both' });
  });

  it('shows one deck per level; a level without cards offers to add one', () => {
    renderHome();

    expect(lowDeck()).toHaveAccessibleName('Baixa, 2 cartas');
    expect(screen.getByRole('button', { name: 'Alta, 1 carta' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Média, vazio. Pôr uma carta' })).toBeEnabled();
    expect(screen.getByRole('heading', { level: 1, name: 'Como está sua energia?' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Feitas hoje: 0. Ver relatório' })).toHaveAttribute('href', '/report');
    expect(screen.queryByRole('link', { name: /jeitos de usar/ })).not.toBeInTheDocument();
  });

  it('draws a card from the chosen deck', async () => {
    renderHome();
    fireEvent.click(lowDeck());

    const title = await screen.findByRole('heading', { level: 2 });
    expect(['Regar as plantas', 'Separar o lixo']).toContain(title.textContent);
    expect(screen.getByText('Energia baixa')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Outra' })).toBeEnabled();
    expect(useStore.getState().selectedLevel).toBe(EffortLevel.LOW);
    expect(useStore.getState().currentTask?.title).toBe(title.textContent);
  });

  it('completes the card, puts it on the pile and goes straight back to the decks', async () => {
    renderHome();
    fireEvent.click(lowDeck());
    fireEvent.click(await screen.findByRole('button', { name: 'Feito' }));

    await waitFor(() => expect(screen.getByText('Feitas hoje: 1')).toBeInTheDocument());
    expect(screen.getAllByTestId('pile-card')).toHaveLength(1);
    expect(useStore.getState().tasks.filter((t) => t.isCompleted)).toHaveLength(1);
    expect(useStore.getState().currentTask).toBeNull();
    expect(screen.getByRole('button', { name: 'Baixa, 1 carta' })).toBeEnabled();
    expect(screen.getByRole('link', { name: 'Feitas hoje: 1. Ver relatório' })).toHaveAttribute('href', '/report');
  });

  it('turns a deck pale when its last card is done, saying when a card comes back', async () => {
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: 'Alta, 1 carta' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Feito' }));

    expect(await screen.findByRole('button', { name: 'Alta, volta em 7 dias. Pôr uma carta' })).toBeEnabled();
    expect(screen.getByText('volta em 7 dias')).toBeInTheDocument();
    expect(useStore.getState().tasks.find((t) => t.id === 'high-1')?.isCompleted).toBe(true);
    expect(useStore.getState().selectedLevel).toBeNull();
  });

  it('keeps the place of "Outra" when the deck has a single card', async () => {
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: 'Alta, 1 carta' }));

    expect(await screen.findByRole('button', { name: 'Feito' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Outra' })).not.toBeInTheDocument();
  });

  it('"Outra" swaps the card, says when the whole deck was seen and starts it again', async () => {
    renderHome();
    fireEvent.click(lowDeck());
    const first = (await screen.findByRole('heading', { level: 2 })).textContent;

    fireEvent.click(screen.getByRole('button', { name: 'Outra' }));
    await waitFor(() => expect(screen.getByRole('heading', { level: 2 }).textContent).not.toBe(first));
    expect(screen.getByText('Você já viu as 2 cartas deste monte.')).toBeInTheDocument();
    // Clicks while a card is still turning are ignored; let it settle first.
    await new Promise((resolve) => setTimeout(resolve, 50));

    fireEvent.click(screen.getByRole('button', { name: 'Recomeçar o monte' }));
    await waitFor(() => expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(first));
    expect(screen.getByRole('button', { name: 'Outra' })).toBeInTheDocument();
  });

  it('"Voltar" puts the card away without completing it', async () => {
    renderHome();
    fireEvent.click(lowDeck());
    fireEvent.click(await screen.findByRole('button', { name: 'Voltar' }));

    expect(useStore.getState().currentTask).toBeNull();
    expect(useStore.getState().selectedLevel).toBeNull();
    expect(lowDeck()).toBeInTheDocument();
    expect(useStore.getState().tasks.every((t) => !t.isCompleted)).toBe(true);
  });

  it('reopens a task that was left open, face up', () => {
    useStore.setState({ currentTask: bathroom, selectedLevel: EffortLevel.HIGH });
    renderHome();

    expect(screen.getByRole('heading', { level: 2, name: 'Faxina no banheiro' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Baixa,/ })).not.toBeInTheDocument();
  });

  it('says when every deck is empty and when the next card comes back', () => {
    const tomorrow = addDays(new Date(), 1).getTime();
    useStore.setState({
      tasks: [
        { ...water, isCompleted: true, lastCompletedAt: Date.now(), nextAvailableAt: tomorrow, recurrenceUnit: 'days', recurrenceInterval: 1 },
        { ...trash, isCompleted: true, lastCompletedAt: subDays(new Date(), 1).getTime() },
      ],
    });
    renderHome();

    expect(screen.getByRole('heading', { level: 1, name: 'Feito por hoje' })).toBeInTheDocument();
    expect(screen.getByText('A próxima carta volta amanhã.')).toBeInTheDocument();
    expect(screen.getByText('Feitas hoje: 1')).toBeInTheDocument();
    expect(screen.getAllByTestId('pile-card')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Baixa, volta amanhã. Pôr uma carta' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Alta, vazio. Pôr uma carta' }));
    expect(screen.getByRole('dialog', { name: 'Nova carta' })).toBeInTheDocument();
  });

  it('says when no card will come back on its own', () => {
    useStore.setState({ tasks: [{ ...water, isCompleted: true, lastCompletedAt: Date.now() }] });
    renderHome();

    expect(screen.getByText('Nenhuma carta volta sozinha.')).toBeInTheDocument();
  });

  describe('first time', () => {
    beforeEach(() => {
      useStore.setState({ tasks: [] });
    });

    it('shows the three decks empty', () => {
      renderHome();

      expect(screen.getByRole('heading', { level: 1, name: 'Montes vazios' })).toBeInTheDocument();
      expect(screen.getByText('Toque num monte pra começar.')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Baixa, vazio. Pôr uma carta' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Média, vazio. Pôr uma carta' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Alta, vazio. Pôr uma carta' })).toBeInTheDocument();
      expect(screen.queryByText(/Feitas hoje/)).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Sem ideias? Ver jeitos de usar' })).toHaveAttribute('href', '/ways');
    });

    it('opens "Nova carta" on the tapped deck and puts the card in it', async () => {
      renderHome();
      fireEvent.click(screen.getByRole('button', { name: 'Média, vazio. Pôr uma carta' }));

      const dialog = screen.getByRole('dialog', { name: 'Nova carta' });
      expect(dialog).toBeInTheDocument();
      expect(screen.getByRole('radio', { name: 'Média' })).toHaveAttribute('aria-checked', 'true');
      expect(screen.getByRole('textbox', { name: 'Título' })).toHaveFocus();

      fireEvent.change(screen.getByRole('textbox', { name: 'Título' }), { target: { value: 'Trocar a roupa de cama' } });
      fireEvent.click(screen.getByRole('button', { name: 'Pôr no monte' }));

      expect(await screen.findByRole('button', { name: 'Média, 1 carta' }, { timeout: 2000 })).toBeInTheDocument();
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
      expect(useStore.getState().tasks).toMatchObject([{ title: 'Trocar a roupa de cama', level: EffortLevel.MEDIUM }]);
      expect(screen.getByRole('heading', { level: 1, name: 'Como está sua energia?' })).toBeInTheDocument();
    });

    it('closes "Nova carta" without saving', async () => {
      renderHome();
      fireEvent.click(screen.getByRole('button', { name: 'Baixa, vazio. Pôr uma carta' }));
      fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
      expect(useStore.getState().tasks).toHaveLength(0);
    });
  });

  it('shows "Sugeridas do dia" while some card is in a deck, and opens the list', async () => {
    useStore.setState({ tasks: [{ ...water, isCompleted: true, lastCompletedAt: Date.now() }] });
    renderHome();
    expect(screen.queryByRole('button', { name: 'Sugeridas do dia' })).not.toBeInTheDocument();

    useStore.setState({ tasks: [water, { ...bathroom, lastCompletedAt: subDays(new Date(), 20).getTime() }] });
    fireEvent.click(await screen.findByRole('button', { name: 'Sugeridas do dia' }));
    expect(await screen.findByRole('dialog', { name: 'Sugeridas do dia' })).toBeInTheDocument();
    expect(screen.getByText('Faxina no banheiro')).toBeInTheDocument();
  });

  it('shows only the energy decks when Settings says so', () => {
    useStore.setState({ homeView: 'energy' });
    renderHome();
    expect(lowDeck()).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Sugeridas do dia' })).not.toBeInTheDocument();
  });

  it('shows only the list of "Sugeridas do dia", straight on the home screen, when Settings says so', () => {
    useStore.setState({ homeView: 'suggested' });
    renderHome();
    expect(screen.getByRole('heading', { level: 1, name: 'Sugeridas do dia' })).toBeInTheDocument();
    expect(screen.getAllByTestId('suggested-card')).toHaveLength(3);
    expect(screen.queryByRole('button', { name: /^Baixa/ })).not.toBeInTheDocument();
  });

  it('shows the decks before the first card, whatever Settings says', () => {
    useStore.setState({ tasks: [], homeView: 'suggested' });
    renderHome();
    expect(screen.getByRole('button', { name: /^Baixa/ })).toBeInTheDocument();
  });
});
