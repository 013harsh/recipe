import axios from "axios";
import { useEffect } from "react";

const Home = () => {
  const getproduct = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products/1");
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    console.log("home.jsx mounted");
    getproduct();
    return () => {
      console.log("home.jsx unmounted");
    };
  });

  return (
    <div className="">
      <h1>HOME</h1>
      <button className="px-3 mt-3 bg-gray-400 rounded " onClick={getproduct}>
        click
      </button>
    </div>
  );
};

export default Home;
