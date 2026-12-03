import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import AppLayout from './AppLayout';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppLayout><p>Page</p></AppLayout>
    </MemoryRouter>,
  );

describe('AppLayout', () => {
  it('shows the cards and settings icons on top', () => {
    renderAt('/');

    expect(screen.getByRole('link', { name: 'Cartas' })).toHaveAttribute('href', '/catalog');
    expect(screen.getByRole('link', { name: 'Configurações' })).toHaveAttribute('href', '/settings');
  });

  it('leaves out the cards icon on the cards page', () => {
    renderAt('/catalog');

    expect(screen.queryByRole('link', { name: 'Cartas' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Configurações' })).toBeInTheDocument();
  });

  it('shows no icons on the settings pages', () => {
    renderAt('/settings');

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });
});
