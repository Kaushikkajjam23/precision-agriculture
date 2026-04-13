import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-primary-green to-light-green shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌾</span>
            <Link to="/" className="text-white font-bold text-xl hover:text-gray-100 transition">
              Precision Agriculture
            </Link>
          </div>
          <div className="flex space-x-8">
            <Link to="/" className="text-white hover:text-gray-100 font-medium transition">
              Home
            </Link>
            <Link to="/predict" className="text-white hover:text-gray-100 font-medium transition">
              Predict
            </Link>
            <Link to="/about" className="text-white hover:text-gray-100 font-medium transition">
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
