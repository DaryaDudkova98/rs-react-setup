import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Header } from '../app/layout/Header';

describe('Header', () => {
  it('renders title and triggers error on button click', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<Header />);

    expect(screen.getByText('Weather Dashboard')).toBeInTheDocument();

    const button = screen.getByRole('button', { name: /trigger error/i });
    expect(() => fireEvent.click(button)).toThrow('Test error triggered from Header');

    consoleErrorSpy.mockRestore();
  });
});
