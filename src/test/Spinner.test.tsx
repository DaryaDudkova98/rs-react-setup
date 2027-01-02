import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Spinner } from '../components/Spinner/Spinner';

describe('Spinner', () => {
  it('renders with status role and label', () => {
    render(<Spinner size={48} />);
    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
  });
});
