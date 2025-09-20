import { createContext,useEffect, useState } from "react";

export const recipecontext = createContext(null);

const RecipeContext = (props) => {
  const [data, setdata] = useState([]);
  
  useEffect(()=>{
    setdata(JSON.parse(localStorage.getItem("recipes") || "[]"));

    localStorage.getItem("recipes")
  },[])

  return (
    <recipecontext.Provider value={{ data, setdata }}>
      {props.children}
    </recipecontext.Provider>
  );
};

export default RecipeContext;



//  {
//       id: 1,
//       title: "Classic Pizza",
//       ingr: [
//         "Pizza dough",
//         "Tomato sauce",
//         "Fresh mozzarella cheese",
//         "Fresh basil leaves",
//         "Olive oil",
//         "Salt and pepper to taste",
//       ],
//       inst: [
//         "Preheat the oven to 475°F (245°C).",
//         "Roll out the pizza dough and spread tomato sauce evenly.",
//         "Top with slices of fresh mozzarella and fresh basil leaves.",
//       ],
//       image: "https://cdn.dummyjson.com/recipe-images/1.webp",
//       category: "dinner",
//       decs: "Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.Slice and serve hot.",
//       chef: "harsh aggarwal"
//     },