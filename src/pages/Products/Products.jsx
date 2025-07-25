import React, { useEffect, useState } from "react";

import useAxios from "../../hooks/useAxios";
import ProductCard from "../Home/Home/ProductCard";

const Products = () => {
  const axios = useAxios();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Fetch accepted products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("/products?status=accepted");
        setProducts(res.data || []);
      } catch (error) {
        console.error("Failed to load products", error);
      }
    };

    fetchProducts();
  }, [axios]);

  // Filter products on search term change
  useEffect(() => {
    if (!searchTerm) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchTerm, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Products</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search products by name..."
        className="input input-bordered w-full max-w-md mb-8"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Products;
