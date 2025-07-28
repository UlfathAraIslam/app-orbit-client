/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import useAxios from '../../../hooks/useAxios';
import { FaEye, FaTrash } from 'react-icons/fa';

const ReportedContents = () => {
  const axiosSecure = useAxios();
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axiosSecure.get('/products/reported')
      .then(res => {
        setReports(res.data);
      });
  }, []);

  const handleDelete = (id) => {
    axiosSecure.delete(`/products/${id}`)
      .then(() => {
        setReports(prev => prev.filter(item => item._id !== id));
      });
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-6 text-center">🛑 Reported Products</h2>
      <div className="overflow-x-auto bg-base-100 shadow-lg rounded-lg">
        <table className="table w-full">
          <thead className="bg-base-200 text-base-content">
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Owner Email</th>
              <th>Reported Tags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, index) => (
              <tr key={report._id}>
                <td>{index + 1}</td>
                <td className="font-medium">{report.name}</td>
                <td className="text-sm">{report.ownerEmail}</td>
                <td>{Array.isArray(report.tags) ? report.tags.join(', ') : 'N/A'}</td>
                <td className="space-x-2">
                  <Link to={`/products/${report._id}`}>
                    <button className="btn btn-sm btn-info">
                      <FaEye className="mr-1" /> View
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(report._id)}
                    className="btn btn-sm btn-error"
                  >
                    <FaTrash className="mr-1" /> Delete
                  </button>
                </td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-gray-500 py-4">
                  No reported products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportedContents;
