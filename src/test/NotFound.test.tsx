import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { NotFound } from '../pages/NotFound/NotFound';

describe('NotFound page', () => {
  it('renders 404 message and navigates back to catalog on link click', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/unknown-dimension']}>
        <Routes>
          <Route path="/catalog" element={<div>Catalog Destination</div>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /character not found/iu })).toBeInTheDocument();
    expect(screen.getByText(/fell into a portal/iu)).toBeInTheDocument();

    const backLink = screen.getByRole('link', { name: /back to catalog/iu });
    expect(backLink).toHaveAttribute('href', '/catalog');

    await user.click(backLink);
    expect(screen.getByText('Catalog Destination')).toBeInTheDocument();
  });
});
