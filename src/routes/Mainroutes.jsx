import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Recipes from "../pages/Recipes";
import About from "../pages/About";
import Create from "../pages/Create";
import SingleRecipe from "../pages/SingleRecipe";
import Pagenotfound from "../pages/Pagenotfound";
import Fav from "../pages/fav";

const mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recipes/details/:id" element={<SingleRecipe />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/about" element={<About />} />
      <Route path="/Create" element={<Create />} />
      <Route path="/Fav" element={<Fav />} />
      <Route path="*" element={<Pagenotfound />} />
    </Routes>
  );
};

export default mainroutes;
