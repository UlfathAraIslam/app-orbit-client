/* eslint-disable react-hooks/exhaustive-deps */
import { useParams, useNavigate } from "react-router";
import { useEffect, useState} from "react";
import { FaThumbsUp } from "react-icons/fa";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import useAxios from "../../hooks/useAxios";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const navigate = useNavigate();
  const { user } = useAuth();
  const axios = useAxios();

  // Fetch product
  useEffect(() => {
    axios.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  // Fetch reviews
  useEffect(() => {
    axios.get(`/reviews/${id}`)
      .then(res => setReviews(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleUpvote = () => {
  if (!user) return navigate("/login");

  axios.post("/vote", {
    productId: id,
    userEmail: user.email,
  })
    .then(() => {
      setProduct(prev => ({ ...prev, votes: (prev.votes || 0) + 1 }));
    })
    .catch(err => {
      Swal.fire("Error", err.response?.data?.message || err.message, "error");
    });
};


  const handleReport = () => {
    if (!user) return navigate("/login");
    axios.post(`/reports`, {
      productId: id,
      userEmail: user.email,
    })
      .then(() => Swal.fire("Reported!", "This product has been reported.", "success"))
      .catch(err => Swal.fire("Error!", err.message, "error"));
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!user) return navigate("/login");

    const reviewData = {
      productId: id,
      reviewerName: user.displayName,
      reviewerImage: user.photoURL,
      description: reviewText,
      rating: rating,
    };

    axios.post(`/reviews`, reviewData)
      .then(() => {
        Swal.fire("Review Posted!", "", "success");
        setReviewText("");
        setRating(5);
        // Refetch reviews
        axios.get(`/reviews/${id}`)
          .then(res => setReviews(res.data));
      })
      .catch(err => Swal.fire("Error!", err.message, "error"));
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 border rounded shadow space-y-6">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded" />
      <p>{product.description}</p>
      <div className="flex gap-4 items-center mt-4">
        <button onClick={handleUpvote} className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          <FaThumbsUp /> {product.votes || 0}
        </button>
        <button onClick={handleReport} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Report
        </button>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-2">
        {Array.isArray(product.tags) && product.tags.map((tag, i) => (
          <span key={i} className="border text-sm px-2 py-1 rounded">{tag}</span>
        ))}
      </div>

      {/* Reviews */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Reviews</h2>
        <div className="space-y-4">
          {reviews.length > 0 ? reviews.map((rev, i) => (
            <div key={i} className="border p-4 rounded shadow-sm">
              <div className="flex gap-3 items-center mb-2">
                <img src={rev.reviewerImage} alt="" className="w-10 h-10 rounded-full" />
                <div>
                  <h3 className="font-bold">{rev.reviewerName}</h3>
                  <p className="text-yellow-500">Rating: {rev.rating}⭐</p>
                </div>
              </div>
              <p>{rev.description}</p>
            </div>
          )) : <p>No reviews yet.</p>}
        </div>
      </div>

      {/* Post Review */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Post Your Review</h2>
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <input type="text" value={user?.displayName} readOnly className="input input-bordered w-full" />
          <input type="text" value={user?.photoURL} readOnly className="input input-bordered w-full" />
          <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} required placeholder="Write your review..." className="textarea textarea-bordered w-full"></textarea>
          <input type="number" min="1" max="5" value={rating} onChange={e => setRating(e.target.value)} className="input input-bordered w-full" />
          <button type="submit" className="btn btn-primary">Submit Review</button>
        </form>
      </div>
    </div>
  );
};

export default ProductDetails;
