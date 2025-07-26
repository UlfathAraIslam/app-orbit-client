// components/ProductCard.jsx
import { useNavigate } from "react-router";
import { FaArrowUp } from "react-icons/fa";
import Swal from "sweetalert2";

import axios from "axios";
import useAuth from "../../../hooks/useAuth";

const ProductCard = ({ product, refetch }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleVote = async () => {
    if (!user) return navigate("/login");

    try {
      const res = await axios.post("https://app-orbit-server-pi.vercel.app/vote", {
        productId: product._id,
        userEmail: user.email,
      });

      if (res.data?.success) {
        Swal.fire("Voted!", "Thanks for voting!", "success");
        refetch();
      }
    } catch (error) {
      Swal.fire(
        "Oops!",
        error.response?.data?.message || "Vote failed",
        "error"
      );
    }
  };

  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition-all bg-white dark:bg-gray-800">
      <img
        src={product.image}
        alt={product.name}
        className="rounded mb-4 h-40 object-cover w-full"
      />
      <h3
        className="text-lg font-bold cursor-pointer hover:underline text-blue-600 dark:text-blue-300"
        onClick={() => navigate(`/product/${product._id}`)}
      >
        {product.name}
      </h3>
      <div className="flex gap-2 my-2 flex-wrap">
        {Array.isArray(product.tags) &&
          product.tags.map((tag, i) => (
            <span
              key={i}
              className="text-sm bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
      </div>
      <button
        disabled={
          !user ||
          user?.email === product.ownerEmail ||
          product.votedUsers?.includes(user.email)
        }
        onClick={handleVote}
        className="mt-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded flex items-center gap-2"
      >
        <FaArrowUp />
        {product.votes}
      </button>
    </div>
  );
};

export default ProductCard;
