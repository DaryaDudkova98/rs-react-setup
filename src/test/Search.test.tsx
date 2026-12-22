import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { Search } from '../pages/Catalog/Search';

describe('Search component', () => {
  it('submits trimmed query on SCAN button click', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<Search value="" onSearch={onSearch} />);

    const input = screen.getByPlaceholderText(/search characters/iu);
    await user.type(input, '  Rick  ');
    await user.click(screen.getByRole('button', { name: /scan/iu }));

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('Rick');
  });

  it('submits query on Enter key and ignores unchanged query', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<Search value="Morty" onSearch={onSearch} />);

    const input = screen.getByDisplayValue('Morty');
    await user.keyboard('{Enter}');
    expect(onSearch).not.toHaveBeenCalled();

    await user.clear(input);
    await user.type(input, 'Summer{Enter}');

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('Summer');
  });
});
