import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HomePreview from './HomePreview';

const tap = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }));

describe('HomePreview', () => {
  it('draws a card from the deck tapped, and another one on "Outra"', async () => {
    render(<HomePreview />);
    expect(screen.getByRole('heading', { name: 'Como está sua energia?' })).toBeInTheDocument();

    await tap('Baixa, 3 cartas');
    expect(screen.getByText('Energia baixa')).toBeInTheDocument();
    expect(screen.getByText('Regar as plantas')).toBeInTheDocument();

    await tap('Outra');
    expect(screen.queryByText('Regar as plantas')).not.toBeInTheDocument();
    expect(screen.getByText('Tirar o lixo')).toBeInTheDocument();

    await tap('Voltar aos montes');
    expect(screen.queryByText('Tirar o lixo')).not.toBeInTheDocument();
    expect(screen.getByText('Feitas hoje: 0')).toBeInTheDocument();
  });

  it('sends a done card to the pile and keeps the focus in the phone', async () => {
    render(<HomePreview />);
    await tap('Média, 3 cartas');
    await tap('Feito');

    expect(screen.getByRole('button', { name: 'Média, 2 cartas' })).toBeInTheDocument();
    expect(screen.getByText('Feitas hoje: 1')).toBeInTheDocument();
    expect(screen.getAllByTestId('pile-card')).toHaveLength(1);
    expect(screen.getByRole('region', { name: 'Prévia do app' })).toContainElement(document.activeElement as HTMLElement);
  });

  it('ends when every card is done, and starts over', async () => {
    render(<HomePreview />);
    for (const level of ['Baixa', 'Média', 'Alta']) {
      for (let left = 3; left > 0; left--) {
        await tap(new RegExp(`^${level}, ${left}`));
        await tap('Feito');
      }
    }
    expect(screen.getByRole('heading', { name: 'Feito por hoje' })).toBeInTheDocument();
    expect(screen.getAllByText('volta amanhã')).toHaveLength(3);

    await tap('Recomeçar a prévia');
    expect(screen.getByRole('button', { name: 'Alta, 3 cartas' })).toBeInTheDocument();
    expect(screen.getByText('Feitas hoje: 0')).toBeInTheDocument();
  });
});
