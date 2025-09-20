import { useContext, useEffect, useState } from "react";
import { recipecontext } from "../Context/RecipeContext";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const { data, setdata } = useContext(recipecontext);
  const params = useParams();
  const recipe = data.find((r) => params.id == r.id);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: recipe || {},
  });

  useEffect(() => {
    if (recipe) reset(recipe);
  }, [recipe, reset]);

  const updatedHandler = (updatedRecipe) => {
    const index = data.findIndex((r) => params.id === r.id);
    if (index === -1) return;

    const updatedData = [...data];
    updatedData[index] = { ...updatedData[index], ...updatedRecipe };

    setdata(updatedData);
    localStorage.setItem("recipes", JSON.stringify(updatedData));
    toast.success("Recipe Updated");
    console.log("update", updatedData[index]);
  };

  const deleteHandler = () => {
    // const index = data.findIndex((r) => params.id == r.id);
    // if (index === -1) return;

    const updatedData = data.filter((r) => r.id !== params.id);
    //  data.filter((_, i) => i !== index);
    setdata(updatedData);
    localStorage.setItem("recipes", JSON.stringify(updatedData));
    toast.success("Recipe Deleted");
    console.log("Deleted recipe at index", updatedData);
  };

  const [favroite, setFavroite] = useState(
    JSON.parse(localStorage.getItem("fav")) || []
  );

  const FavHandler = () => {
    let copyfav = [...favroite];
    copyfav.push(recipe);
    setFavroite(copyfav);
    localStorage.setItem("fav", JSON.stringify(copyfav));
  };
  const UnFavHandler = () => {
    const filterfav = favroite.filter((f) => f.id != recipe?.id);
    setFavroite(filterfav);
    localStorage.setItem("fav", JSON.stringify(filterfav));
  };

  if (!recipe) return "Loading...";

  return (
    <div className="flex w-full gap-x-[20vw] bg-[#E6B67C]">
      <div className="relative w-[35vw] p-3 left-[2%] shadow-lg ">
        {favroite.find((f) => f.id == recipe?.id) ? (
          <i
            onClick={UnFavHandler}
            className="text-3xl text-red-900 absolute right-[2%] ri-heart-fill"
          ></i>
        ) : (
          <i
            onClick={FavHandler}
            className="text-3xl text-red-900 absolute right-[2%] ri-heart-line"
          ></i>
        )}

        <h1 className="pb-6 text-3xl font-bold text-white ">{recipe.title}</h1>
        <img
          className="h-[20vh] rounded-sm w-[20vw] mb-[2vh]"
          src={recipe.image}
          alt={recipe.title}
        />
        <small className="text-xl font-bold text-[#A4B335]">
          {recipe.chef}
        </small>
        <p className="text-[16px] font-semibold">
          {recipe.decs?.slice(0, 1000)}...{" "}
          <small className="text-[#3E5620]">more</small>
        </p>
      </div>

      {/* Right side: edit form */}
      <div className="w-[23vw]">
        <form className="p-2 " onSubmit={handleSubmit(updatedHandler)}>
          <input
            className="block p-2 bg-transparent border-b outline-0"
            {...register("image")}
            type="url"
            placeholder="Enter image URL"
          />

          <input
            className="block p-2 bg-transparent border-b outline-0"
            {...register("title")}
            type="text"
            placeholder="Recipe title"
          />

          <input
            className="block p-2 bg-transparent border-b outline-0"
            {...register("chef")}
            type="text"
            placeholder="Chef"
          />

          <textarea
            className="block p-2 bg-transparent border-b outline-0"
            {...register("decs")}
            placeholder="Enter the description"
          ></textarea>

          <textarea
            className="block p-2 bg-transparent border-b outline-0"
            {...register("ingr")}
            placeholder="// Write ingredients separated by commas"
          ></textarea>

          <textarea
            className="block p-2 bg-transparent border-b outline-0"
            {...register("inst")}
            placeholder="// Write instructions separated by commas"
          ></textarea>

          <select
            className="block p-2 text-black bg-transparent border-b outline-0"
            {...register("category")}
          >
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Super">Super</option>
            <option value="Dinner">Dinner</option>
          </select>

          <button
            type="submit"
            className="block px-4 py-2 mt-5 bg-[#A4B335] text-[#FFF] rounded-sm"
          >
            Update Recipe
          </button>

          <button
            type="button"
            className="block px-4 py-2 mt-5 bg-red-900 text-[#FFF] rounded-sm"
            onClick={deleteHandler}
          >
            Delete Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default SingleRecipe;
