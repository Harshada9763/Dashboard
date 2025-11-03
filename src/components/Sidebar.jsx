import React from "react";
import { Home, Info, DollarSign, Settings, User, LogOut } from "lucide-react";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[rgba(0,0,0,0.4)] bg-opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-md z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center gap-1 p-6">
          <span className="text-green-600 font-extrabold text-2xl">FARM</span>
          <span className="text-sm text-gray-500 font-medium">app</span>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col mt-4 space-y-1 px-4">
          <a href="#" className="flex items-center gap-3 p-3 rounded-lg text-green-600 font-semibold bg-green-50">
            <Home size={18} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
            <Info size={18} /> How it works
          </a>
          <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
            <DollarSign size={18} /> Repayment
          </a>
          <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
            <Settings size={18} /> Setting
          </a>
          <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-gray-700">
            <User size={18} /> Profile
          </a>
        </nav>

        {/* Logout */}
        <div className="absolute bottom-8 left-0 w-full px-4">
          <button className="flex items-center gap-3 text-gray-600 hover:text-red-500 w-full p-3 rounded-lg hover:bg-gray-50">
            <LogOut size={18} /> Log out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
