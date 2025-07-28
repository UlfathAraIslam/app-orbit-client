/* eslint-disable no-unused-vars */
import { Link, useNavigate } from "react-router";
import { FaThumbsUp, FaExternalLinkAlt } from "react-icons/fa";
import Swal from "sweetalert2";
import { useState } from "react";
import moment from "moment";
import useAuth from "../../hooks/useAuth";
import useAxios from "../../hooks/useAxios";

const ProductCard = ({ product, refetch }) => {
  const { user } = useAuth();
  const axios = useAxios();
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
      const res = await axios.post(`/vote`, {
        productId: product._id,
        userEmail: user.email,
      });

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
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition p-4 space-y-4">
      <div
        className="cursor-pointer"
        onClick={() => navigate(`/products/${product._id}`)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-44 object-cover rounded-xl"
        />
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-blue-600">
            <Link to={`/products/${product._id}`}>{product.name}</Link>
          </h2>
          {product.externalLink && (
            <a
              href={product.externalLink}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-500 hover:text-blue-600 flex items-center gap-1"
            >
              Visit <FaExternalLinkAlt />
            </a>
          )}
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
          {product.description || "No description available."}
        </p>

        <div className="flex gap-2 flex-wrap mt-2">
          {(Array.isArray(product.tags)
            ? product.tags
            : product.tags?.split(",")
          )?.map((tag, idx) => (
            <span
              key={idx}
              className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full"
            >
              #{tag.trim()}
            </span>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
        <div className="flex items-center gap-2">
          <img
            src={product.ownerImage}
            alt="Owner"
            className="w-7 h-7 rounded-full object-cover"
          />
          <span>{product.ownerName}</span>
        </div>
        <span>{moment(product.createdAt).fromNow()}</span>
      </div>

      <button
        onClick={handleVote}
        disabled={isVoting || isOwner || alreadyVoted}
        className={`mt-2 flex items-center gap-2 justify-center px-4 py-2 w-full rounded-md text-white transition ${
          isVoting || isOwner || alreadyVoted
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
        title={
          isOwner
            ? "You can't vote for your own product"
            : alreadyVoted
            ? "You already voted"
            : "Click to upvote"
        }
      >
        <FaThumbsUp />
        {product.votes || 0}
      </button>
    </div>
  );
};

export default ProductCard;
