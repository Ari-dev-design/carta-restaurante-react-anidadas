import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import MenuList from "./components/MenuList/MenuList";
import "./App.css";

function App() {
  const [platos, setPlatos] = useState([]);
  const [estaCargando, setEstaCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const traerPlatos = async () => {
      try {
        const respuesta = await fetch(
          "https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood"
        );

        if (!respuesta.ok) {
          throw new Error("Error al cargar los datos");
        }

        const datos = await respuesta.json();

        const platosNormalizados = datos.meals.map((meal) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          category: "Seafood",
          thumb: meal.strMealThumb,
          price: (Math.random() * (25 - 8) + 8).toFixed(2),
        }));

        setPlatos(platosNormalizados);
        setEstaCargando(false);
      } catch (err) {
        setError(err.message);
        setEstaCargando(false);
      }
    };

    traerPlatos();
  }, []);

  return (
    <div className="app">
      <Header />

      <main className="main">
        {estaCargando && (
          <p className="loading-message"> Cargando platos deliciosos...</p>
        )}

        {error && <div className="error-message"> Error: {error}</div>}

        {!estaCargando && !error && platos && <MenuList meals={platos} />}
      </main>
    </div>
  );
}

export default App;
