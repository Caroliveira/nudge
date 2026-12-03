import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { addDays, subDays } from 'date-fns';
import DeckCards from './DeckCards';
import { useStore } from '../../../store/useStore';
import { EffortLevel, Task } from '../../../types';

const water: Task = { id: 'water', title: 'Regar as plantas', level: EffortLevel.LOW, recurrenceUnit: 'days', recurrenceInterval: 1 };
const trash: Task = { id: 'trash', title: 'Separar o lixo reciclável', level: EffortLevel.LOW, recurrenceUnit: 'weeks', recurrenceInterval: 2 };
const sheets: Task = {
  id: 'sheets', title: 'Trocar a roupa de cama', level: EffortLevel.MEDIUM, recurrenceUnit: 'weeks', recurrenceInterval: 1,
  isCompleted: true, lastCompletedAt: subDays(new Date(), 4).getTime(), nextAvailableAt: addDays(new Date(), 3).getTime(),
};
const closet: Task = {
  id: 'closet', title: 'Arrumar o armário', level: EffortLevel.HIGH, recurrenceUnit: 'none',
  isCompleted: true, lastCompletedAt: subDays(new Date(), 3).getTime(),
};

const renderCards = () =>
  render(
    <MemoryRouter>
      <DeckCards />
    </MemoryRouter>,
  );

const cardTitles = () =>
  screen.queryAllByTestId('deck-card').map((card) => within(card).getAllByRole('button')[0].firstElementChild?.textContent);

describe('DeckCards', () => {
  beforeEach(() => {
    useStore.setState({ tasks: [water, trash, sheets, closet] });
  });

  it('groups the cards by deck and says when each one comes back', () => {
    renderCards();

    expect(screen.getByRole('button', { name: /^Baixa\s*2 cartas$/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /^Média\s*1 carta$/ })).toBeInTheDocument();
    expect(screen.getByText('Todo dia')).toBeInTheDocument();
    expect(screen.getByText('A cada 2 semanas')).toBeInTheDocument();
    expect(screen.getByText('Toda semana · volta em 3 dias')).toBeInTheDocument();
    expect(screen.getByText('Uma vez · fora do jogo')).toBeInTheDocument();
  });

  it('puts a card waiting to come back, or out of play, back in its deck', () => {
    renderCards();

    fireEvent.click(screen.getByRole('button', { name: 'Pôr de volta no monte: Arrumar o armário' }));
    expect(useStore.getState().tasks.find((t) => t.id === 'closet')).toMatchObject({
      isCompleted: false, nextAvailableAt: undefined, lastCompletedAt: closet.lastCompletedAt,
    });
    expect(screen.getByText('Uma vez · feita há 3 dias')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Pôr de volta no monte: Trocar a roupa de cama' }));
    expect(useStore.getState().tasks.find((t) => t.id === 'sheets')?.isCompleted).toBe(false);
    expect(screen.getByText('Toda semana · feita há 4 dias')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Pôr de volta no monte/ })).not.toBeInTheDocument();
  });

  it('marks a card done on another day as done again, and undoing that brings the earlier time back', () => {
    renderCards();

    fireEvent.click(screen.getByRole('button', { name: 'Fiz de novo: Trocar a roupa de cama' }));
    const again = useStore.getState().tasks.find((t) => t.id === 'sheets')!;
    expect(again.isCompleted).toBe(true);
    expect(again.lastCompletedAt).toBeGreaterThan(sheets.lastCompletedAt!);
    expect(screen.getByText('Toda semana · feita hoje')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Desfazer: Trocar a roupa de cama' }));
    expect(useStore.getState().tasks.find((t) => t.id === 'sheets')).toMatchObject({
      isCompleted: true, lastCompletedAt: sheets.lastCompletedAt, nextAvailableAt: sheets.nextAvailableAt,
    });
    expect(screen.getByText('Toda semana · volta em 3 dias')).toBeInTheDocument();
  });

  it('offers to write the card a search did not find', async () => {
    renderCards();

    fireEvent.click(screen.getByRole('button', { name: 'Buscar cartas' }));
    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar cartas' }), { target: { value: '  limpar a geladeira ' } });
    expect(screen.getByText('Nenhuma carta com “limpar a geladeira”.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Criar “Limpar a geladeira”' }));
    await waitFor(() => expect(screen.getByDisplayValue('Limpar a geladeira')).toBeInTheDocument());
  });

  it('completes a card and undoes it', () => {
    renderCards();

    fireEvent.click(screen.getByRole('button', { name: 'Concluir: Regar as plantas' }));
    expect(useStore.getState().tasks.find((t) => t.id === 'water')?.isCompleted).toBe(true);
    expect(screen.getByText('Todo dia · feita hoje')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Desfazer: Regar as plantas' }));
    expect(useStore.getState().tasks.find((t) => t.id === 'water')?.isCompleted).toBe(false);
  });

  it('searches without accents and filters by status', () => {
    renderCards();

    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Buscar cartas' }));
    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar cartas' }), { target: { value: 'RECICLAVEL' } });
    expect(cardTitles()).toEqual(['Separar o lixo reciclável']);

    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar cartas' }), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Feitas' }));
    expect(screen.getByRole('button', { name: 'Feitas' })).toHaveAttribute('aria-pressed', 'true');
    expect(cardTitles()).toEqual(['Trocar a roupa de cama', 'Arrumar o armário']);

    fireEvent.click(screen.getByRole('button', { name: 'No monte' }));
    expect(cardTitles()).toEqual(['Regar as plantas', 'Separar o lixo reciclável']);
    // Decks with nothing to show are left out while filtering.
    expect(screen.queryByRole('button', { name: /^Média/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Hoje' }));
    expect(screen.getByText('Nenhuma carta aqui.')).toBeInTheDocument();
  });

  it('opens and closes a deck', () => {
    renderCards();
    const header = screen.getByRole('button', { name: /^Baixa\s*2 cartas$/ });

    fireEvent.click(header);
    expect(header).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Regar as plantas')).not.toBeInTheDocument();

    fireEvent.click(header);
    expect(screen.getByText('Regar as plantas')).toBeInTheDocument();
  });

  it('writes a new card into the chosen deck', async () => {
    renderCards();
    fireEvent.click(screen.getByRole('button', { name: 'Pôr carta em Baixa' }));
    expect(screen.getByRole('heading', { name: 'Nova carta' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Pôr no monte' }));
    expect(screen.getByText('Escreva o que precisa ser feito.')).toBeInTheDocument();
    expect(useStore.getState().tasks).toHaveLength(4);

    fireEvent.change(screen.getByRole('textbox', { name: 'Título' }), { target: { value: 'Limpar o filtro' } });
    fireEvent.click(screen.getByRole('radio', { name: 'Alta' }));
    expect(screen.getByText('Energia alta')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Outro' }));
    fireEvent.click(screen.getByRole('button', { name: 'Mais' }));
    fireEvent.change(screen.getByRole('combobox', { name: 'Unidade' }), { target: { value: 'months' } });
    fireEvent.click(screen.getByRole('button', { name: 'Pôr no monte' }));

    await waitFor(() => expect(useStore.getState().tasks).toHaveLength(5), { timeout: 2000 });
    expect(useStore.getState().tasks[0]).toMatchObject({
      title: 'Limpar o filtro', level: EffortLevel.HIGH, recurrenceUnit: 'months', recurrenceInterval: 3,
    });
    expect(await screen.findByText('A cada 3 meses')).toBeInTheDocument();
  });

  it('keeps titles to 50 letters and counts the last ten', () => {
    renderCards();
    fireEvent.click(screen.getByRole('button', { name: 'Pôr carta em Baixa' }));
    const title = screen.getByRole('textbox', { name: 'Título' });
    expect(title).toHaveAttribute('maxLength', '50');

    fireEvent.change(title, { target: { value: 'a'.repeat(39) } });
    expect(screen.queryByText('39/50')).not.toBeInTheDocument();
    fireEvent.change(title, { target: { value: 'a'.repeat(45) } });
    expect(screen.getByText('45/50')).toBeInTheDocument();
    expect(screen.getByText('45 de 50 letras')).toBeInTheDocument();
  });

  it('writes cards in a sheet over the list, and closes it without saving on cancel', async () => {
    renderCards();
    fireEvent.click(screen.getByRole('button', { name: 'Pôr carta em Média' }));
    expect(screen.getByRole('dialog', { name: 'Nova carta' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Média' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('Regar as plantas')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Todo mês' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(useStore.getState().tasks).toHaveLength(4);
  });

  it('edits a card and takes another out of the deck', async () => {
    renderCards();
    fireEvent.click(screen.getByRole('button', { name: /^Separar o lixo reciclável/ }));
    expect(screen.getByRole('heading', { name: 'Editar carta' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Outro' })).toHaveAttribute('aria-checked', 'true');

    fireEvent.change(screen.getByRole('textbox', { name: 'Título' }), { target: { value: 'Separar o lixo' } });
    fireEvent.click(screen.getByRole('radio', { name: 'Toda semana' }));
    fireEvent.click(screen.getByRole('button', { name: 'Salvar carta' }));

    await waitFor(() => expect(useStore.getState().tasks.find((t) => t.id === 'trash')).toMatchObject({
      title: 'Separar o lixo', recurrenceUnit: 'weeks', recurrenceInterval: 1,
    }), { timeout: 2000 });

    fireEvent.click(await screen.findByRole('button', { name: /^Arrumar o armário/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Tirar do baralho' }));
    expect(useStore.getState().tasks.find((t) => t.id === 'closet')).toBeUndefined();
    // The sheet slides away before it leaves the page.
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.queryByText('Arrumar o armário')).not.toBeInTheDocument();
  });

  it('points to the CSV import when there are no cards yet', () => {
    useStore.setState({ tasks: [] });
    renderCards();

    expect(screen.getByRole('button', { name: 'vá para Configurações' })).toBeInTheDocument();
    expect(screen.getAllByText('Nenhuma carta neste monte.')).toHaveLength(3);
    expect(screen.queryByRole('button', { name: /Pôr carta$/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Pôr carta em Alta' }));
    expect(screen.getByRole('radio', { name: 'Alta' })).toHaveAttribute('aria-checked', 'true');
  });

  it('shows five cards of a long deck and the rest on "Ver mais"', () => {
    const many = Array.from({ length: 8 }, (_, i): Task => ({
      id: `m${i}`, title: `Carta ${i}`, level: EffortLevel.LOW, recurrenceUnit: 'none',
    }));
    useStore.setState({ tasks: many });
    renderCards();

    expect(screen.getAllByTestId('deck-card')).toHaveLength(5);
    fireEvent.click(screen.getByRole('button', { name: 'Ver mais 3' }));
    expect(screen.getAllByTestId('deck-card')).toHaveLength(8);
    fireEvent.click(screen.getByRole('button', { name: 'Ver menos' }));
    expect(screen.getAllByTestId('deck-card')).toHaveLength(5);

    // A search shows every match.
    fireEvent.click(screen.getByRole('button', { name: 'Buscar cartas' }));
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'carta' } });
    expect(screen.getAllByTestId('deck-card')).toHaveLength(8);
  });
});
