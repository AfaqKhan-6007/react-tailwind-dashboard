import React from "react";

const Sidebar: React.FC = () => {
  return (
    <aside className="bg-gray-800 text-white w-64 min-h-screen p-6 hidden md:block">
      <h2 className="text-lg font-semibold mb-6">Menu</h2>
      <ul className="space-y-3">
        <li><a href="#" className="block hover:text-blue-400">Dashboard</a></li>
        <li><a href="#" className="block hover:text-blue-400">Users</a></li>
        <li><a href="#" className="block hover:text-blue-400">Settings</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
