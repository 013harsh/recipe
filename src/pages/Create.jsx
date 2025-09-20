import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { useContext } from "react";
import { recipecontext } from "../Context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
// import {Recipes} from "../pages/Recipes";

const Create = () => {
  const { data, setdata } = useContext(recipecontext);
  const { register, handleSubmit, reset } = useForm();

  const submitHandler = (recipe) => {
    const nagvigate = useNavigate;
    recipe.id = nanoid();
    const copydata = [...data];
    copydata.push(recipe);
    setdata(copydata);
    // setdata([...data, recipe])
    localStorage.setItem("recipes", JSON.stringify(copydata));
    toast.success("new recipe created");
    reset();
    nagvigate("/Recipes");
  };

  return (
    <form
      className=" rounded px-5 p-4 w-[21vw] text-[#000] bg-[#E6B67C]"
      onSubmit={handleSubmit(submitHandler)}
    >
      <input
        className="block p-2 bg-transparent border-b outline-0"
        {...register("image")}
        type="url"
        placeholder="Enter image URL"
      />
      <small className="text-[#000]">This is how the error is Shown</small>

      <input
        className="block p-2 bg-transparent border-b outline-0"
        {...register("title")}
        type="text"
        placeholder="recipe title"
      />

      <input
        className="block p-2 bg-transparent border-b outline-0"
        {...register("chef")}
        type="text"
        placeholder="chef"
      />

      <textarea
        className="block p-2 bg-transparent border-b outline-0"
        {...register("decs")}
        type="text"
        placeholder="enter the description"
      ></textarea>

      <textarea
        className="block p-2 bg-transparent border-b outline-0"
        {...register("ingr")}
        type="text"
        placeholder="//write ingredients seperated by comma "
      ></textarea>

      <textarea
        className="block p-2 bg-transparent border-b outline-0"
        {...register("inst")}
        type="text"
        placeholder="//write instruction seperated by comma "
      ></textarea>

      <select
        className="block p-2 bg-transparent border-b outline-0"
        {...register("category")}
        type="text"
        placeholder="//write instruction seperated by comma "
      >
        <option value="Breakfast">Breakfast</option>
        <option value="lunch">lunch</option>
        <option value="super">super</option>
        <option value="dinner">dinner</option>
      </select>

      <button className="block px-4 py-2 mt-5 bg-[#A4B335] text-[#FFF] rounded-sm ">
        Save Recipes
      </button>
    </form>
  );
};

export default Create;
