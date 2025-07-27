/* eslint-disable no-unused-vars */
import { Link, useNavigate } from "react-router";
import { FaThumbsUp } from "react-icons/fa";
import Swal from "sweetalert2";
import axios from "axios";
import useAuth from "../../hooks/useAuth";
import { useState } from "react";

const ProductCard = ({ product, refetch }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isVoting, setIsVoting] = useState(false);

  const handleVote = async () => {
    if (!user) {
      localStorage.setItem("intendedVoteProductId", product._id);
      Swal.fire({
        title: "Login Required",
        text: "Please log in to upvote this product.",
        icon: "info",
        confirmButtonText: "Go to Login",
      }).then(() => {
        navigate("/login");
      });
      return;
    }

    try {
      setIsVoting(true);
      const res = await axios.post(
        `https://app-orbit-server-pi.vercel.app/vote`,
        {
          productId: product._id,
          userEmail: user.email,
        }
      );

      if (res.data?.success) {
        Swal.fire("Upvoted!", "Your vote has been counted.", "success");
        localStorage.removeItem("intendedVoteProductId");
        refetch();
      } else {
        Swal.fire("Oops", res.data?.message || "Already voted", "warning");
      }
    } catch (error) {
      Swal.fire("Error", "Something went wrong", "error");
    } finally {
      setIsVoting(false);
    }
  };

  const isOwner = user?.email === product.ownerEmail;
  const alreadyVoted = product.votedUsers?.includes(user?.email);

  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition-all bg-white dark:bg-gray-800">
      <img
        src={product.image}
        alt={product.name}
        className="rounded mb-4 h-40 object-cover w-full cursor-pointer"
        onClick={() => navigate(`/product/${product._id}`)}
      />
      <Link to={`/products/${product._id}`}>
        <h2 className="text-xl font-semibold text-blue-600 hover:underline cursor-pointer">
          {product.name}
        </h2>
      </Link>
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
        onClick={handleVote}
        disabled={isVoting || isOwner || alreadyVoted}
        className={`mt-2 flex items-center gap-2 px-4 py-2 rounded text-white ${
          isVoting || isOwner || alreadyVoted
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600"
        }`}
        title={
          isOwner
            ? "You can't vote for your own product"
            : alreadyVoted
            ? "You already voted"
            : ""
        }
      >
        <FaThumbsUp />
        {product.votes ?? 0}
      </button>
    </div>
  );
};

export default ProductCard;
