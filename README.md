# Carta Restaurante – SPA con Rutas y Subrutas Anidadas

## Descripción del Proyecto

Aplicación web de una sola página (SPA) desarrollada con React 18 y Vite que muestra un menú interactivo de restaurante de mariscos. La aplicación implementa un sistema completo de navegación con React Router DOM, incluyendo rutas dinámicas y subrutas anidadas. Consume datos de la API pública TheMealDB para obtener información de los platos y genera precios aleatorios para cada uno.

## Tecnologías Utilizadas

- ⚛️ **React 18** - Biblioteca de JavaScript para construir interfaces de usuario
- ⚡ **Vite** - Herramienta de construcción y desarrollo
- 🌐 **React Router DOM v6** - Enrutamiento y navegación para aplicaciones React
- 🎨 **CSS3** - Estilos y diseño responsive
- 🍽️ **TheMealDB API** - API pública de comidas

## Dependencias Instaladas

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.x.x"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.3",
    "vite": "^5.4.10"
  }
}
```

## Características Principales

- Sistema completo de navegación con rutas dinámicas y anidadas
- Listado de platos de mariscos con imagen, nombre, categoría y precio
- Detalle individual de cada plato con instrucciones de preparación
- Navegación por categorías de comida
- Consumo de API externa mediante fetch y useEffect
- Gestión de estados de carga y manejo de errores
- Diseño responsive con CSS Grid que se adapta a diferentes pantallas
- Componentes reutilizables y organizados en carpetas
- Arquitectura modular y escalable
- Breadcrumbs para mejorar la experiencia de navegación

## Navegación Implementada

La aplicación cuenta con un sistema completo de rutas y subrutas:

| Ruta                  | Descripción                                                              |
| --------------------- | ------------------------------------------------------------------------ |
| `/`                   | Página principal con imágenes interactivas por categoría                 |
| `/meals`              | Lista de sugerencias de platos con grid visual                           |
| `/meals/:id`          | Detalle completo de un plato específico con ingredientes e instrucciones |
| `/categorias`         | Vista general de todas las categorías disponibles                        |
| `/categorias/:nombre` | Lista de platos filtrada por categoría específica                        |

### Ejemplos de Uso de Navegación

**Navegación a la página principal:**

```
http://localhost:5173/
```

**Ver listado de todos los platos:**

```
http://localhost:5173/meals
```

**Ver detalle de un plato específico:**

```
http://localhost:5173/meals/52959
```

Muestra el detalle completo del plato con ID 52959, incluyendo imagen grande, ingredientes, medidas e instrucciones de preparación.

**Ver todas las categorías:**

```
http://localhost:5173/categorias
```

**Ver platos de una categoría específica:**

```
http://localhost:5173/categorias/Seafood
http://localhost:5173/categorias/Beef
http://localhost:5173/categorias/Chicken
```

Filtra y muestra únicamente los platos que pertenecen a la categoría seleccionada.

**Flujo de navegación típico del usuario:**

1. Entra a la página principal (`/`)
2. Hace clic en una categoría y navega a `/categorias/Seafood`
3. Selecciona un plato específico y ve su detalle en `/meals/52959`
4. Usa los breadcrumbs para volver a la lista de categorías

## Estructura del Proyecto

```
menu-restaurante/
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   ├── MenuItem/
│   │   │   ├── MenuItem.jsx
│   │   │   └── MenuItem.css
│   │   ├── MenuList/
│   │   │   ├── MenuList.jsx
│   │   │   └── MenuList.css
│   │   └── Breadcrumbs/
│   │       ├── Breadcrumbs.jsx
│   │       └── Breadcrumbs.css
│   ├── pages/
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │   ├── MealList/
│   │   │   ├── MealList.jsx
│   │   │   └── MealList.css
│   │   ├── MealDetail/
│   │   │   ├── MealDetail.jsx
│   │   │   └── MealDetail.css
│   │   └── Category/
│   │       ├── CategoryList.jsx
│   │       ├── CategoryDetail.jsx
│   │       └── Category.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
└── README.md
```

## Instalación y Uso

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm o yarn

### Pasos de instalación

**1. Clonar o descargar el proyecto**

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/menu-restaurante.git

# Entrar al directorio del proyecto
cd menu-restaurante
```

**2. Instalar las dependencias**

```bash
# Instalar todas las dependencias necesarias
npm install

# O si usas yarn
yarn install
```

**3. Ejecutar el proyecto en modo desarrollo**

```bash
# Iniciar el servidor de desarrollo
npm run dev

# O si usas yarn
yarn dev
```

**4. Abrir el navegador**

El proyecto se ejecutará automáticamente en:

```
http://localhost:5173/
```

## Funcionalidades Implementadas

### Componente App.jsx

- Configura el sistema de rutas con React Router DOM
- Define el layout principal con Header persistente
- Establece las rutas principales y anidadas
- Maneja la navegación entre componentes

```javascript
// Ejemplo de implementación
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import MealList from "./pages/MealList/MealList";
import MealDetail from "./pages/MealDetail/MealDetail";
import CategoryList from "./pages/Category/CategoryList";
import CategoryDetail from "./pages/Category/CategoryDetail";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/meals" element={<MealList />} />
        <Route path="/meals/:id" element={<MealDetail />} />
        <Route path="/categorias" element={<CategoryList />} />
        <Route path="/categorias/:nombre" element={<CategoryDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Página Home

- Muestra imágenes representativas de diferentes categorías
- Implementa navegación mediante enlaces clicables
- Diseño visual atractivo con grid de imágenes

### Página MealList

- Gestiona los estados principales: platos, carga y errores
- Realiza el fetch a la API de TheMealDB usando useEffect
- Normaliza los datos obtenidos transformándolos a estructura consistente
- Genera precios aleatorios entre 8€ y 25€ para cada plato
- Renderiza la cuadrícula de platos usando CSS Grid

```javascript
// Ejemplo de implementación
const [meals, setMeals] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
    .then((response) => response.json())
    .then((data) => {
      const normalizedMeals = data.meals.map((meal) => ({
        id: meal.idMeal,
        name: meal.strMeal,
        thumb: meal.strMealThumb,
        category: "Seafood",
        price: (Math.random() * (25 - 8) + 8).toFixed(2),
      }));
      setMeals(normalizedMeals);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
}, []);
```

### Página MealDetail

- Obtiene el ID del plato desde los parámetros de la URL usando useParams
- Realiza fetch al endpoint de detalle de la API
- Muestra información completa: imagen, nombre, categoría, área, instrucciones
- Lista ingredientes con sus medidas correspondientes
- Maneja estados de carga y errores específicos

```javascript
// Ejemplo de implementación
import { useParams } from "react-router-dom";

const { id } = useParams();
const [meal, setMeal] = useState(null);

useEffect(() => {
  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then((response) => response.json())
    .then((data) => {
      setMeal(data.meals[0]);
    })
    .catch((err) => setError(err.message));
}, [id]);

// Extraer ingredientes y medidas
const ingredients = [];
for (let i = 1; i <= 20; i++) {
  if (meal[`strIngredient${i}`]) {
    ingredients.push({
      ingredient: meal[`strIngredient${i}`],
      measure: meal[`strMeasure${i}`],
    });
  }
}
```

### Página CategoryList

- Obtiene todas las categorías disponibles de la API
- Muestra tarjetas con imagen y nombre de cada categoría
- Implementa navegación hacia los platos de cada categoría

### Página CategoryDetail

- Obtiene el nombre de la categoría desde los parámetros de la URL
- Filtra y muestra únicamente platos de la categoría seleccionada
- Genera precios aleatorios para cada plato mostrado
- Permite navegar al detalle de cada plato

### Componente MenuItem

- Muestra la información individual de cada plato
- Incluye efectos hover para mejorar la experiencia de usuario
- Diseño de tarjeta con imagen, título, categoría y precio
- Implementa Link de React Router para navegación

```javascript
// Ejemplo de implementación
import { Link } from "react-router-dom";

function MenuItem({ id, name, thumb, category, price }) {
  return (
    <Link to={`/meals/${id}`} className="menu-item">
      <img src={thumb} alt={name} />
      <h3>{name}</h3>
      <p className="category">{category}</p>
      <p className="price">{price}€</p>
    </Link>
  );
}
```

### Componente Header

- Encabezado visual con título y subtítulo del menú
- Permanece visible en todas las rutas de la aplicación
- Incluye navegación principal

### Componente Breadcrumbs

- Muestra la ruta de navegación actual
- Permite volver a rutas anteriores con un clic
- Se actualiza dinámicamente según la ubicación

## API Utilizada

### Endpoints principales

**Listado de platos por categoría:**

```
https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood
```

Devuelve:

- `idMeal` - ID único del plato
- `strMeal` - Nombre del plato
- `strMealThumb` - URL de la imagen

**Detalle completo de un plato:**

```
https://www.themealdb.com/api/json/v1/1/lookup.php?i=52959
```

Devuelve:

- Información completa del plato
- Ingredientes y medidas (strIngredient1-20, strMeasure1-20)
- Instrucciones de preparación
- Categoría, área geográfica, tags

**Listado de todas las categorías:**

```
https://www.themealdb.com/api/json/v1/1/categories.php
```

Devuelve:

- `idCategory` - ID de la categoría
- `strCategory` - Nombre de la categoría
- `strCategoryThumb` - Imagen representativa
- `strCategoryDescription` - Descripción

## Capturas de Pantalla

### Página Principal

![Página Principal](./screenshots/home.png)

_Vista de la página de inicio con categorías destacadas y navegación principal_

### Lista de Platos

![Lista de Platos](./screenshots/meals.png)

_Grid completo de platos con precios y categorías_

### Detalle de Plato

![Detalle de Plato](./screenshots/detail.png)

_Vista detallada de un plato con ingredientes, medidas e instrucciones de preparación_

### Lista de Categorías

![Categorías](./screenshots/categories.png)

_Todas las categorías disponibles con imágenes representativas_

### Platos por Categoría

![Platos por Categoría](./screenshots/category-detail.png)

_Vista filtrada de platos pertenecientes a una categoría específica_

## Historial de Cambios

### v2.0 - Noviembre 2025

- Implementación de React Router DOM con rutas dinámicas
- Añadidas subrutas anidadas (`/meals/:id`, `/categorias/:nombre`)
- Navegación completa con breadcrumbs
- Layout persistente con Header
- Páginas de detalle de platos
- Sistema de categorías navegable
- Mejoras en la arquitectura del proyecto

### v1.0 - Octubre 2025

- Versión inicial con listado de 25 platos
- Consumo de API TheMealDB
- Diseño responsive con CSS Grid
- Componentes modulares (Header, MenuItem, MenuList)
- Gestión de estados con React Hooks

## Autor

**Aridane Quevedo Cabrera**  
2º DAMN

## Fecha

Octubre - Noviembre 2025
