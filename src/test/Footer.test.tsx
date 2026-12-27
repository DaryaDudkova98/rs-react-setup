import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Footer } from '../layout/Footer';

describe('Footer', () => {
  it('renders footer links and redraws lace wave on window resize', () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    expect(screen.getByText(/All sensibilities reserved/iu)).toBeInTheDocument();

    window.dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(150);
    vi.useRealTimers();
  });

  it('handles missing svg ref gracefully', async () => {
    vi.resetModules();
    vi.doMock('react', async () => {
      const actual = await vi.importActual<typeof import('react')>('react');
      return { ...actual, useRef: () => ({ current: null }) };
    });

    const { Footer: FooterWithoutRef } = await import('../layout/Footer');
    render(
      <MemoryRouter>
        <FooterWithoutRef />
      </MemoryRouter>,
    );

    expect(screen.getByText(/All sensibilities reserved/iu)).toBeInTheDocument();
    vi.doUnmock('react');
  });
});
