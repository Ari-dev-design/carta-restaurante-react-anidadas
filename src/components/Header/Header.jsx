import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="text-group">
          <h1 className="header-title">Nuestros Mariscos</h1>
          <p className="header-subtitle">Los mejores platos del mar</p>
        </div>
        <nav className="navbar">
          <ul>
            <li>
              <NavLink to="/" end>
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink to="/meals">Platos</NavLink>
            </li>
            <li>
              <NavLink to="/categories">Categorías</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
