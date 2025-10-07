import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col h-screen bg-purple-100 p-6 justify-center items-center gap-4 mb-4">
      <h2 className="text-3xl font-bold mb-6 text-center ">
        Rick & Morty Characters
      </h2>
      <Link
        to="/chracters"
        className="flex  items-center justify-center  gap-3 p-4 bg-purple-600 hover:bg-purple-500 rounded-lg text-2xl text-white transition-all"
      >
        Go to Character List <ArrowRight />
      </Link>
    </div>
  );
};

export default Home;
