import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import MealList from "./pages/MealList/MealList";
import MealDetail from "./pages/MealDetail/MealDetail";
import Category from "./pages/Category/Category";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="meals" element={<MealList />} />
          <Route path="meals/:id" element={<MealDetail />} />
          <Route path="categorias" element={<Category />} />
          <Route path="categorias/:nombre" element={<Category />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
