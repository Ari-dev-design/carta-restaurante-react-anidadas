import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import MenuList from "../../components/MenuList/MenuList";
import "./Category.css";

function Category() {
  const { nombre } = useParams();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        if (nombre) {
          // Mostrar platos por categoría
          const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?c=${nombre}`
          );
          if (!res.ok) throw new Error("Error al cargar los platos");
          const json = await res.json();

          const platosConPrecio = json.meals.map((meal) => ({
            id: meal.idMeal,
            name: meal.strMeal,
            category: nombre,
            thumb: meal.strMealThumb,
            price: (Math.random() * (25 - 8) + 8).toFixed(2),
          }));

          setData(platosConPrecio);
        } else {
          // Mostrar lista de categorías
          const res = await fetch(
            "https://www.themealdb.com/api/json/v1/1/categories.php"
          );
          if (!res.ok) throw new Error("Error al cargar las categorías");
          const json = await res.json();
          setData(json.categories);
        }
        setIsLoading(false);
      } catch (err) {
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchData();
  }, [nombre]);

  if (isLoading) return <p className="loading-message">Cargando...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="category">
      {nombre ? (
        <>
          <h2>Platos de {nombre}</h2>
          <MenuList meals={data} />
        </>
      ) : (
        <>
          <h2>Categorías de Platos</h2>
          <div className="category-grid">
            {data.map((cat) => (
              <Link
                to={`/categorias/${cat.strCategory}`}
                className="category-card"
                key={cat.idCategory}
              >
                <img src={cat.strCategoryThumb} alt={cat.strCategory} />
                <h3>{cat.strCategory}</h3>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Category;
