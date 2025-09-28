import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const BorrowStats = ({ data = [] }) => {
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <div className="bg-white shadow-md rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-4">Most Borrowed Books</h2>
      {hasData ? (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="text-gray-500 text-center py-12">No data available</div>
      )}
    </div>
  );
};

export default BorrowStats;