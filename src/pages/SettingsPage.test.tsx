import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SettingsPage from './SettingsPage';
import { useStore } from '../store/useStore';
import { EffortLevel, Task } from '../types';

const tasks: Task[] = [
  { id: 'a', title: 'Regar', level: EffortLevel.LOW, recurrenceUnit: 'days' },
  { id: 'b', title: 'Lixo', level: EffortLevel.HIGH, recurrenceUnit: 'weeks' },
];

const renderPage = () =>
  render(
    <MemoryRouter>
      <SettingsPage />
    </MemoryRouter>,
  );

describe('SettingsPage', () => {
  beforeEach(() => {
    useStore.setState({ tasks, currentStreak: 3, bestStreak: 5 });
  });

  it('lists what can be done with the cards, the about links and the version', () => {
    renderPage();

    expect(screen.getByRole('heading', { name: 'Suas cartas' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Jeitos de usar/ })).toHaveAttribute('href', '/ways');
    expect(screen.getByRole('button', { name: 'Exportar cartas para CSV' })).toBeEnabled();
    expect(screen.getByRole('button', { name: /Trazer cartas de um arquivo/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Baixar exemplo/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sobre' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Política de Privacidade/ })).toHaveAttribute('href', '/privacy');
    expect(screen.getByText(`Nudge ${__APP_VERSION__}`)).toBeInTheDocument();
  });

  it('asks before erasing everything, and can be cancelled', () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: /Apagar tudo/ }));
    expect(screen.getByText('2 cartas e a sequência saem deste aparelho. Não dá pra desfazer.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(useStore.getState().tasks).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: /Apagar tudo/ }));
    fireEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Apagar tudo' }));

    expect(useStore.getState()).toMatchObject({ tasks: [], currentStreak: 0, bestStreak: 0 });
    expect(screen.getByText('Tudo apagado.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Apagar tudo/ })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Exportar cartas para CSV' })).toBeDisabled();
  });
});
