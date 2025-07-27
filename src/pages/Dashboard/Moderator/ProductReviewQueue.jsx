/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import useAxios from '../../../hooks/useAxios';

const ProductReviewQueue = () => {
  const axios = useAxios();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('/products/review/queue')
      .then(res => {
        setProducts(res.data);
        console.log('fetched products', res.data);
      });
  }, []);

  const handleAction = (id, action) => {
    axios.patch(`/moderator/products/${id}/status`, { status: action })
      .then(() => {
        setProducts(prev =>
          prev.map(product =>
            product._id === id ? { ...product, status: action } : product
          )
        );
      });
  };

  const markFeatured = (id) => {
    axios.patch(`/moderator/products/${id}/featured`, { featured: true })
      .then(() => alert("Marked as featured"));
  };

  return (
    <div className="p-6 bg-base-100 rounded-xl shadow-md">
      <h2 className="text-3xl font-semibold mb-6 text-primary">🕵️ Product Review Queue</h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products in review queue.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead className="bg-base-200">
              <tr>
                <th>#</th>
                <th>Product Name</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products
                .sort((a, b) => a.status === 'pending' ? -1 : 1)
                .map((product, index) => (
                  <tr key={product._id}>
                    <th>{index + 1}</th>
                    <td className="font-medium">{product.name}</td>
                    <td>
                      <span className={`badge 
                        ${product.status === 'pending' && 'badge-warning'} 
                        ${product.status === 'accepted' && 'badge-success'} 
                        ${product.status === 'rejected' && 'badge-error'}
                      `}>
                        {product.status}
                      </span>
                    </td>
                    <td className="space-x-2 text-center">
                      <Link to={`/products/${product._id}`}>
                        <button className="btn btn-sm btn-outline">View</button>
                      </Link>
                      <button
                        onClick={() => markFeatured(product._id)}
                        className="btn btn-sm btn-warning"
                      >
                        Feature
                      </button>
                      <button
                        onClick={() => handleAction(product._id, 'accepted')}
                        className="btn btn-sm btn-success"
                        disabled={product.status === 'accepted'}
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleAction(product._id, 'rejected')}
                        className="btn btn-sm btn-error"
                        disabled={product.status === 'rejected'}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProductReviewQueue;
