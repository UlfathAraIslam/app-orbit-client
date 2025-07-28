import { Link } from "react-router";
import { FaRocket } from "react-icons/fa";

const Banner = () => {
  return (
    <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] text-white py-16 px-4 md:px-20 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
      {/* Text Section */}
      <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Discover. Share. Launch.
        </h1>
        <p className="text-lg md:text-xl text-gray-300">
          AppOrbit is your destination to explore trending Web Apps, AI Tools,
          Software, Games, and Mobile Apps. Share your innovations or discover the next big thing!
        </p>
        <Link to="/products">
          <button className="bg-blue-700 px-6 py-3 text-lg font-semibold rounded-md shadow-md flex items-center gap-2 transition duration-300">
            <FaRocket /> Explore Products
          </button>
        </Link>
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src="https://plus.unsplash.com/premium_photo-1725907643560-8d2dc0124337?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YWklMjBhZ2VudHxlbnwwfHwwfHx8MA%3D%3D"
          alt="Tech Launch"
          className="w-full max-w-md rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default Banner;
