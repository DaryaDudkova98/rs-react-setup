import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { Pagination } from '../pages/Catalog/Pagination';

describe('Pagination component', () => {
  it('disables PREV on first page and navigates to next or specific page', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    render(<Pagination currentPage={1} totalPages={10} onPageChange={onPageChange} />);

    const prevBtn = screen.getByRole('button', { name: /prev/iu });
    const nextBtn = screen.getByRole('button', { name: /next/iu });

    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeEnabled();
    expect(screen.getByRole('button', { name: '1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('…')).toBeInTheDocument();

    await user.click(nextBtn);
    expect(onPageChange).toHaveBeenCalledWith(2);

    await user.click(screen.getByRole('button', { name: '10' }));
    expect(onPageChange).toHaveBeenCalledWith(10);
  });

  it('renders both ellipses on middle page and disables NEXT on last page', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    const { rerender } = render(
      <Pagination currentPage={5} totalPages={10} onPageChange={onPageChange} />,
    );

    expect(screen.getAllByText('…')).toHaveLength(2);
    await user.click(screen.getByRole('button', { name: /prev/iu }));
    expect(onPageChange).toHaveBeenCalledWith(4);

    rerender(<Pagination currentPage={10} totalPages={10} onPageChange={onPageChange} />);
    expect(screen.getByRole('button', { name: /next/iu })).toBeDisabled();
  });
});
