import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MigratePage from './MigratePage';
import { handoffUrl } from '../utils/migration';

const saved = JSON.stringify({ state: { tasks: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] }, version: 0 });

describe('MigratePage', () => {
  it('hands the saved cards to the app on a tap', async () => {
    const go = vi.fn();
    render(<MigratePage saved={saved} hash="#n=code-1" go={go} />);

    expect(screen.getByRole('heading', { name: 'Suas cartas da versão anterior' })).toBeInTheDocument();
    expect(screen.getByText('Encontramos 3 cartas neste aparelho.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Levar 3 cartas para o app' }));

    expect(go).toHaveBeenCalledWith(handoffUrl('code-1', saved));
  });

  it('says so when this device has no card', () => {
    render(<MigratePage saved={null} hash="#n=code-1" />);
    expect(screen.getByText('Nenhuma carta da versão anterior neste aparelho.')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('opened without the app, it points back to the app', () => {
    render(<MigratePage saved={saved} hash="" />);
    expect(screen.getByText(/Abra esta página pelo app Nudge/)).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
