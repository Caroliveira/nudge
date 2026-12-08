import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import WaysPage from './WaysPage';

describe('WaysPage', () => {
  it('lists every way, each opening its own page', () => {
    render(
      <MemoryRouter>
        <WaysPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Jeitos de usar' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /A casa em dia/ })).toHaveAttribute('href', '/ways/home');
    expect(screen.getByRole('link', { name: /Estudos/ })).toHaveAttribute('href', '/ways/study');
    expect(screen.getByRole('link', { name: /Cuidar de mim/ })).toHaveAttribute('href', '/ways/self');
    expect(screen.getByRole('link', { name: /Em passos pequenos/ })).toHaveAttribute('href', '/ways/steps');
  });

  it('puts the way the creator uses first, with its badge', () => {
    render(
      <MemoryRouter>
        <WaysPage />
      </MemoryRouter>,
    );

    const [first, ...others] = screen.getAllByRole('link', { name: /ways|Em passos|casa|Estudos|Cuidar/ });
    expect(first).toHaveTextContent('Como eu uso');
    expect(first).toHaveTextContent('Em passos pequenos');
    for (const link of others) expect(link).not.toHaveTextContent('Como eu uso');
  });
});
