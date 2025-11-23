import MenuItem from "../MenuItem/MenuItem";
import "./MenuList.css";

function MenuList({ meals }) {
  return (
    <div className="menu-list">
      {meals.map((plato) => (
        <MenuItem key={plato.id} meal={plato} />
      ))}
    </div>
  );
}

export default MenuList;
