import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import "./CategoryDetail.css";

function CategoryDetail() {
  const { name } = useParams();
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    const fetchMeals = async () => {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`
      );
      const data = await res.json();
      setMeals(data.meals);
    };

    fetchMeals();
  }, [name]);

  return (
    <div className="category-detail-page">
      <Breadcrumbs />
      <h2>Platos de la categoría {name}</h2>
      <div className="meal-grid">
        {meals.map((meal) => (
          <Link
            key={meal.idMeal}
            to={`/meals/${meal.idMeal}`}
            className="meal-card"
          >
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CategoryDetail;
