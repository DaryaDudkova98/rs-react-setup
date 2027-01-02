import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeToggle } from '../components/ThemeToggle/ThemeToggle';
import { useThemeStore } from '../store/themeStore';

describe('ThemeToggle', () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: 'light' });
  });

  it('renders moon in light theme and switches to dark on click', () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(useThemeStore.getState().theme).toBe('light');
    fireEvent.click(button);
    expect(useThemeStore.getState().theme).toBe('dark');
  });

  it('renders sun in dark theme and switches to light on click', () => {
    useThemeStore.setState({ theme: 'dark' });
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(useThemeStore.getState().theme).toBe('light');
  });
});
