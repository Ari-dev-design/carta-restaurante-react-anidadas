import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import "./MealDetail.css";

function MealDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const fetchMeal = async () => {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await res.json();
      setMeal(data.meals[0]);
    };

    fetchMeal();
  }, [id]);

  if (!meal) return <p className="loading">Cargando detalle del plato...</p>;

  return (
    <div className="meal-detail-page">
      <Breadcrumbs />
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <p>
        <strong>Categoría:</strong> {meal.strCategory}
      </p>
      <p>
        <strong>Área:</strong> {meal.strArea}
      </p>
      <p>
        <strong>Instrucciones:</strong>
      </p>
      <p className="instrucciones">{meal.strInstructions}</p>
    </div>
  );
}

export default MealDetail;
