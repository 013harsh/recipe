import { useContext } from "react";
import { recipecontext } from "../Context/RecipeContext";
import RecipeCard from "../Components/RecipeCard";


const Recipes = () => {
  const { data } = useContext(recipecontext);


  const renderrecipes = data.map((recipe) => (
    // <div key={recipe.id}>
    //   <h1>{recipe.title}</h1>
    // </div>

    <RecipeCard key={recipe.id} recipe={recipe} />
  ));
  return (
    <div className="flex flex-wrap ">
      {data.length > 0 ? renderrecipes : "norecipes found"}
    </div>
  );
};

export default Recipes;
