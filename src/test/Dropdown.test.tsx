import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Dropdown } from '../components/Dropdown/Dropdown';

const options = [
  { value: 'users', label: 'Users' },
  { value: 'repos', label: 'Repositories' },
];

describe('Dropdown', () => {
  it('opens and selects an option', () => {
    const onChange = vi.fn();
    render(<Dropdown value="users" options={options} onChange={onChange} ariaLabel="type" />);
    fireEvent.click(screen.getByRole('button', { name: 'type' }));
    fireEvent.click(screen.getByText('Repositories'));
    expect(onChange).toHaveBeenCalledWith('repos');
  });

  it('closes on outside click', () => {
    render(<Dropdown value="users" options={options} onChange={() => {}} ariaLabel="type" />);
    fireEvent.click(screen.getByRole('button', { name: 'type' }));
    expect(screen.getByText('Repositories')).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByText('Repositories')).not.toBeInTheDocument();
  });

  it('stays open on click inside', () => {
    render(<Dropdown value="users" options={options} onChange={() => {}} ariaLabel="type" />);
    fireEvent.click(screen.getByRole('button', { name: 'type' }));
    expect(screen.getByText('Repositories')).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByRole('button', { name: 'type' }));
    expect(screen.getByText('Repositories')).toBeInTheDocument();
  });
});
