// src/pages/ModeratorDashboard/ReportedContents.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import useAxios from '../../../hooks/useAxios';

const ReportedContents = () => {
  const axiosSecure = useAxios();
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axiosSecure.get('/products/reported')
      .then(res => {
        setReports(res.data);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = (id) => {
    axiosSecure.delete(`/products/${id}`)
      .then(() => {
        setReports(prev => prev.filter(item => item._id !== id));
      });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Reported Products</h2>
      <table className="w-full bg-white">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(report => (
            <tr key={report._id}>
              <td>{report.name}</td>
              <td className="space-x-2">
                <Link to={`/product/${report._id}`}>
                  <button className="btn btn-sm">View</button>
                </Link>
                <button onClick={() => handleDelete(report._id)} className="btn btn-sm btn-error">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportedContents;
