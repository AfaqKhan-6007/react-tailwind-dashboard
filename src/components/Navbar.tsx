import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white dark:bg-gray-900 shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-gray-800 dark:text-white">Test Dashboard</h1>
      <div className="flex items-center space-x-4">
        <button className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Profile</button>
        <button className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
