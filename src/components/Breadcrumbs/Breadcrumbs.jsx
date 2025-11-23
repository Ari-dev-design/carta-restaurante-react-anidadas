import { Link, useLocation } from "react-router-dom";
import "./Breadcrumbs.css";

function Breadcrumbs() {
  const location = useLocation();
  const rutas = location.pathname.split("/").filter(Boolean);

  let pathAcumulado = "";

  return (
    <nav className="breadcrumbs">
      <Link to="/">Inicio</Link>
      {rutas.map((segmento, index) => {
        pathAcumulado += `/${segmento}`;
        const nombre = decodeURIComponent(
          segmento.charAt(0).toUpperCase() + segmento.slice(1)
        );
        return (
          <span key={index}>
            {" > "}
            <Link to={pathAcumulado}>{nombre}</Link>
          </span>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;
