import DashboardLayout from "./DashboardLayout";
import BorrowStats from "../charts/BorrowStats";
import reportsData from "../../data/reportsData"; // ✅ default import

const ReportPage = () => {
  const {
    borrowTrends = [],
    overdueBooks = 0,
    finesCollected = 0,
  } = reportsData || {};

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Reports</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Borrow Trends Chart */}
        <BorrowStats data={borrowTrends} />

        {/* Overdue Books */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Total Students Overdue</h2>
          <p className="text-3xl font-bold text-gray-800">
            {overdueBooks}
          </p>
        </div>

        {/* Fines Collected */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Total Fines Collected</h2>
          <p className="text-3xl font-bold text-gray-800">
            ${finesCollected}
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ReportPage;