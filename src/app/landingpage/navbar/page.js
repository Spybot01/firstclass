import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li><a href="/" className="hover:underline">Home</a></li>
        <li><a href="/dashboard" className="hover:underline">Dashboard</a></li>
        <li><a href="/about" className="hover:underline">About</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
