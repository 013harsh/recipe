import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-end mb-10 font-roboto gap-x-7 p-[10px] text-[17px] border-solid border-[1px] border-gray-400 rounded">
      <NavLink  to="/" className={(e) => e.isActive ? "text-red-300": " "}>Home</NavLink>
      <NavLink  to="/About" className={(e) => e.isActive ? "text-red-300": " "}>About</NavLink>
      <NavLink  to="/Create" className={(e) => e.isActive ? "text-red-300": " "}>Create Recipes</NavLink>
      <NavLink  to="/Recipes" className={(e) => e.isActive ? "text-red-300": " "}>Recipes</NavLink>
      <NavLink  to="/fav" className={(e) => e.isActive ? "text-red-300": " "}>Fav</NavLink> 
    </div>
  );
};

export default Navbar;
