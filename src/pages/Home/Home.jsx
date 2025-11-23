import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [galleryMeals, setGalleryMeals] = useState([]);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(
          "https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood"
        );
        const data = await res.json();
        const randomMeals = data.meals
          .sort(() => 0.5 - Math.random())
          .slice(0, 4);

        const detalles = await Promise.all(
          randomMeals.map(async (meal) => {
            const resDetalle = await fetch(
              `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
            );
            const dataDetalle = await resDetalle.json();
            const categoria = dataDetalle.meals[0].strCategory;

            return {
              id: meal.idMeal,
              name: meal.strMeal,
              thumb: meal.strMealThumb,
              category: categoria,
            };
          })
        );

        setGalleryMeals(detalles);
      } catch (err) {
        console.error("Error al cargar la galería:", err);
      }
    };

    fetchGallery();
  }, []);

  return (
    <div className="home">
      <h1>Bienvenido a nuestro Restaurante</h1>
      <p>Explora nuestros platos y categorías desde la navegación superior.</p>
      <p className="eslogan">¡El gústo es Mío!</p>
      <a href="/meals" className="btn-cta">
        Ver sugerencias del día
      </a>

      <div className="image-gallery">
        {galleryMeals.map((meal) => (
          <Link key={meal.id} to={`/meals/${meal.id}`} className="gallery-item">
            <img src={meal.thumb} alt={meal.name} />
            <p>{meal.name}</p>
            <span className="categoria">{meal.category}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
