import React from "react";
import { Menu } from "lucide-react";

const Header = ({ toggleSidebar }) => {
  return (
    <header className="flex justify-between items-center bg-white shadow-sm px-6 py-4 md:ml-64 fixed top-0 left-0 right-0 z-30">
      {/* Hamburger menu (mobile only) */}
      <button
        className="md:hidden p-2 rounded hover:bg-gray-100"
        onClick={toggleSidebar}
      >
        <Menu size={24} />
      </button>

      {/* Greeting */}
      <h1 className="text-gray-500 font-medium text-lg">
        Hello! <span className="font-semibold text-black">Harshada Barhate</span>
      </h1>

      {/* Right button */}
      <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium">
        Go to website
      </button>
    </header>
  );
};

export default Header;
