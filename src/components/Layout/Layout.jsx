import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

function Layout() {
  return (
    <>
      <header className="layout-header">
        <nav className="layout-nav">
          <NavLink to="/" className="layout-link">
            Inicio
          </NavLink>
          <NavLink to="/meals" className="layout-link">
            Platos
          </NavLink>
          <NavLink to="/categorias" className="layout-link">
            Categorías
          </NavLink>
        </nav>
      </header>

      <main className="layout-content">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
