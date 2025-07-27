// pages/FeaturedProducts.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../../shared/ProductCard';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);

  const fetchFeatured = async () => {
    const res = await axios.get("https://app-orbit-server-pi.vercel.app/featured-products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchFeatured();
  }, []);

  return (
    <section className="my-12 px-4 md:px-20">
      <h2 className="text-2xl font-bold mb-6 text-center">🌟 Featured Products</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product._id} product={product} refetch={fetchFeatured} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
