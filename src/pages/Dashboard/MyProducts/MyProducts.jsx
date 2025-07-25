import React, { useEffect, useState } from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const MyProducts = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (user?.email) {
      axiosSecure.get(`/products?email=${user.email}`)
        .then(res => setProducts(res.data))
        .catch(err => console.error(err));
    }
  }, [user, axiosSecure]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to recover this product!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/products/${id}`);
          setProducts(products.filter(product => product._id !== id));
          Swal.fire('Deleted!', 'Your product has been deleted.', 'success');
        // eslint-disable-next-line no-unused-vars
        } catch (error) {
          Swal.fire('Error!', 'Failed to delete product.', 'error');
        }
      }
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">My Products</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Votes</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>{product.votes || 0}</td>
                <td>
                  <span className={`badge ${
                    product.status === 'accepted' ? 'badge-success' :
                    product.status === 'rejected' ? 'badge-error' :
                    'badge-warning'
                  }`}>
                    {product.status}
                  </span>
                </td>
                <td className="space-x-2">
                  <Link to={`/dashboard/update-product/${product._id}`} className="btn btn-xs btn-info">Update</Link>
                  <button onClick={() => handleDelete(product._id)} className="btn btn-xs btn-error">Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center">No products added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyProducts;
