import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import HomeViewSetting from './HomeViewSetting';
import { useStore } from '../store/useStore';

describe('HomeViewSetting', () => {
  beforeEach(() => {
    useStore.setState({ homeView: 'both' });
  });

  it('offers the three home screens, one picked at a time', () => {
    render(<HomeViewSetting />);
    expect(screen.getByRole('radiogroup', { name: 'Tela inicial' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Montes e sugeridas/ })).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(screen.getByRole('radio', { name: /Só as sugeridas do dia/ }));
    expect(useStore.getState().homeView).toBe('suggested');
    expect(screen.getByRole('radio', { name: /Só as sugeridas do dia/ })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: /Montes e sugeridas/ })).toHaveAttribute('aria-checked', 'false');
  });
});
