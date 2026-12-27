import { Outlet } from 'react-router-dom';
import { List } from './List';

export function CatalogLayout() {
  return (
    <div className="catalog-layout">
      <List />
      <Outlet />
    </div>
  );
}
