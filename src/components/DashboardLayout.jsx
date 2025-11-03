import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="md:ml-64 flex flex-col">
        <Header toggleSidebar={toggleSidebar} />

        {/* Main Content */}
        <main className="pt-24 p-8 text-gray-600 text-center min-h-screen">
          Dashboard Content Here
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
