/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import useAxios from '../../../hooks/useAxios';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

const ProductReviewQueue = () => {
  // const axiosSecure = useAxiosSecure();
  const axios = useAxios();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('/products/review/queue')
      .then(res => {
        setProducts(res.data);
        console.log('fetched products', res.data);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAction = (id, action) => {
    // Notice the /moderator prefix added here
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
    // Also here, added /moderator prefix
    axios.patch(`/moderator/products/${id}/featured`, { featured: true })
      .then(() => alert("Marked as featured"));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Product Review Queue</h2>
      <table className="w-full">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products
            .sort((a, b) => a.status === 'pending' ? -1 : 1)
            .map(product => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td className="space-x-2">
                  <Link to={`/product/${product._id}`}>
                    <button className="btn btn-sm">View</button>
                  </Link>
                  <button onClick={() => markFeatured(product._id)} className="btn btn-sm btn-warning">Make Featured</button>
                  <button
                    onClick={() => handleAction(product._id, 'accepted')}
                    className="btn btn-sm btn-success"
                    disabled={product.status === 'accepted'}
                  >Accept</button>
                  <button
                    onClick={() => handleAction(product._id, 'rejected')}
                    className="btn btn-sm btn-error"
                    disabled={product.status === 'rejected'}
                  >Reject</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductReviewQueue;
