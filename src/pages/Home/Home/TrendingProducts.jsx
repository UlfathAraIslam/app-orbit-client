// pages/TrendingProducts.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import ProductCard from '../../shared/ProductCard';

const TrendingProducts = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchTrending = async () => {
    const res = await axios.get("https://app-orbit-server-pi.vercel.app/trending-products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchTrending();
  }, []);

  return (
    <section className="my-12 px-4 md:px-20">
      <h2 className="text-2xl font-bold mb-6 text-center">🔥 Trending Products</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard key={product._id} product={product} refetch={fetchTrending} />
        ))}
      </div>
      <div className="text-center mt-8">
        <button
          onClick={() => navigate("/products")}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded text-lg"
        >
          Show All Products
        </button>
      </div>
    </section>
  );
};

export default TrendingProducts;
