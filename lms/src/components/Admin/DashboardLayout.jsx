import React from "react";

const DashboardLayout = ({ children }) => (
  <div className="min-h-screen bg-gray-50 p-8">
    {/* Add sidebar, navbar, etc. here if needed */}
    <main className="max-w-7xl mx-auto">{children}</main>
  </div>
);

export default DashboardLayout;