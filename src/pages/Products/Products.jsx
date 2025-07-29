import React, { useEffect, useState } from "react";
import useAxios from "../../hooks/useAxios";
import ProductCard from "../shared/ProductCard";

const Products = () => {
  const axios = useAxios();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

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
    setCurrentPage(1); // Reset to first page on search/filter change
  }, [searchTerm, products]);

  // Pagination calculations
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
        {currentProducts.length > 0 ? (
          currentProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      {/* Pagination Buttons */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2">
          {[...Array(totalPages)].map((_, index) => {
            const page = index + 1;
            return (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`btn btn-sm ${currentPage === page ? "btn bg-blue-600 text-white" : "btn-outline"}`}
              >
                {page}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Products;
