import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li><Link href="/" className="hover:underline">Home</Link></li>
        <li><Link href="/dashboard" className="hover:underline">Dashboard</Link></li>
        <li><Link href="/about" className="hover:underline">About</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
