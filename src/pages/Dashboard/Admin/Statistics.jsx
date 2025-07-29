import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";


const COLORS = ["#0088FE", "#FFBB28", "#FF8042", "#00C49F"];

const Statistics = () => {
  const axiosSecure = useAxiosSecure();
  const [stats, setStats] = useState({
    accepted: 0,
    pending: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalReviews: 0,
  });

  useEffect(() => {
    axiosSecure.get("/admin-stats").then(res => {
      setStats(res.data);
    });
  }, [axiosSecure]);

  const data = [
    { name: "Accepted Products", value: stats.accepted },
    { name: "Pending Products", value: stats.pending },
    { name: "Total Reviews", value: stats.totalReviews },
    { name: "Total Users", value: stats.totalUsers },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">📊 Statistics</h2>
      <div className="w-full max-w-2xl mx-auto bg-base-100 shadow-xl rounded-xl p-6">
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={120}
              fill="#8884d8"
              label
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Statistics;
