import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('App', () => {
  it('renders catalog on start', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /cataloglayout/iu })).toBeInTheDocument();
  });
});
