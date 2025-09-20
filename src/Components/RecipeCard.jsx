import { Link } from "react-router-dom";

const RecipeCard = (props) => {
  const { id, image, title, decs, chef } = props.recipe;
  return (
    <Link
      to={`/recipes/details/${id}`}
      className="mr-3 mb-3 block w-[26vw]  overflow-hidden bg-[#E6B67C] rounded-sm"
    >
      <img
        className="w-full h-[25vh] object-cover rounded"
        src={image}
        alt=""
      />
      <h1 className="px-2 mt-2 text-[#3E5620] font-bold">{title}</h1>
      <small className="px-2  text-[#6E8C2E] font-semibold">{chef}</small>
      <p className="px-2 pb-3  text-[#222222]">
        {decs.slice(0, 1000)}... <small className="text-[#222222]">more</small>
      </p>
    </Link>
  );
};

export default RecipeCard;
