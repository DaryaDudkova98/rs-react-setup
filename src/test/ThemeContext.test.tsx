import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from '../hooks/ThemeContext';

function ThemeConsumer() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span>Current: {theme}</span>
      <button type="button" onClick={toggleTheme}>
        Switch
      </button>
    </div>
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove('dark');
});

describe('ThemeContext toggling and persistence', () => {
  it('toggles theme and saves to localStorage', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByText('Current: light')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Switch' }));

    expect(screen.getByText('Current: dark')).toBeInTheDocument();
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('bridgerton_theme')).toBe('dark');
  });

  it('restores saved dark theme from localStorage', () => {
    localStorage.setItem('bridgerton_theme', 'dark');
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByText('Current: dark')).toBeInTheDocument();
  });
});

describe('ThemeContext system preference and error handling', () => {
  it('uses system dark preference and toggles back to light', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('matchMedia', () => ({ matches: true }));

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByText('Current: dark')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Switch' }));
    expect(screen.getByText('Current: light')).toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  it('handles storage errors and missing provider', () => {
    const getSpy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Blocked');
    });
    const setSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Blocked');
    });

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByText('Current: light')).toBeInTheDocument();
    getSpy.mockRestore();
    setSpy.mockRestore();

    expect(() => render(<ThemeConsumer />)).toThrow('useTheme must be used within ThemeProvider');
  });
});
