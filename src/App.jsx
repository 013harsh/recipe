import Mainroutes from "./routes/mainroutes";
import Navbar from "./Components/Navbar";

const App = () => {
  return (
    <div className="w-screen h-screen px-20 py-10 font-sans bg-[#F2E1C2]"  >
      <Navbar />
      <Mainroutes />
    </div>
  );
};

export default App;
