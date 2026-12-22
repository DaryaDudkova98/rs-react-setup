/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './layout/Layout';
import { CatalogLayout } from './pages/Catalog/CatalogLayout';
import { Detail } from './pages/Catalog/Detail';
import { About } from './pages/About/About';
import { NotFound } from './pages/NotFound/NotFound';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/catalog" element={<CatalogLayout />}>
            <Route path=":id" element={<Detail />} />
          </Route>
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
          <Route index element={<Navigate to="/catalog?page=1" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
