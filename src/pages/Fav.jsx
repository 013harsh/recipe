import RecipeCard from "../Components/RecipeCard"

const Fav = () => {

  const favroite = JSON.parse(localStorage.getItem("fav") || []);

  const renderrecipes = favroite.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ))
  return (
    <div className="flex flex-wrap rounded-sm gap-x-5">
      {favroite.length > 0 ? renderrecipes : "No favroite found!"}
    </div>
  )
}

export default Fav;