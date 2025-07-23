import React from "react";
import { useNavigate } from "react-router";

const Error = () => {
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate("/");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <img
        src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExc3k0aW40ZDNjOTdkNTdicWZhbHhyNjJsNHBqdXh6djRwY2l6ZmMycCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gX3u0staej6wAnRlcP/giphy.webp" // You can replace this with your own image or gif URL
        alt="404 Error"
        className="w-80 h-auto mb-6"
      />
      <h1 className="text-4xl font-bold text-red-500 mb-4">404 - Page Not Found</h1>
      <p className="text-lg text-gray-600 mb-6">
        Oops! The page you are looking for doesn’t exist.
      </p>
      <button
        onClick={handleBackHome}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
      >
        Back to Home
      </button>
    </div>
  );
};

export default Error;
