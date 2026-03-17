import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Generate from "./pages/Generate";
import SavedRecipes from "./pages/SavedRecipes";
import RecipeDetails from "./pages/RecipeDetails";
import PageLoader from "./components/PageLoader";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PageLoader><Home /></PageLoader>} />
      <Route path="/generate" element={<PageLoader><Generate /></PageLoader>} />
      <Route path="/saved" element={<PageLoader><SavedRecipes /></PageLoader>} />
      <Route path="/recipe/:id" element={<PageLoader><RecipeDetails /></PageLoader>} />
    </Routes>
  );
}

export default App;