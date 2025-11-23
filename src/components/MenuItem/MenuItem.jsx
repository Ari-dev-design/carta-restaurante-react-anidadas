import { Link } from "react-router-dom";
import "./MenuItem.css";

function MenuItem({ meal }) {
  return (
    <Link to={`/meals/${meal.id}`} className="menu-item">
      <img src={meal.thumb} alt={meal.name} className="menu-item-image" />

      <div className="menu-item-info">
        <h3 className="menu-item-title">{meal.name}</h3>
        <p className="menu-item-category">{meal.category}</p>
        <p className="menu-item-price">{meal.price}€</p>
      </div>
    </Link>
  );
}

export default MenuItem;
