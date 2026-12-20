import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('App', () => {
  it('renders catalog on start', () => {
    render(<App />);
    const catalogLink = screen.getByRole('link', { name: /catalog/iu });
    expect(catalogLink).toHaveAttribute('aria-current', 'page');
  });
});
