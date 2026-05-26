import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">IF</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Iraavolt</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-green-600">Home</Link>
            <Link to="/marketplace" className="text-gray-700 hover:text-green-600">Marketplace</Link>
            <Link to="/farmer-dashboard" className="text-gray-700 hover:text-green-600">For Farmers</Link>
            <a href="#about" className="text-gray-700 hover:text-green-600">About</a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <button className="flex items-center gap-2 text-red-600 hover:text-red-700">
                <LogOut size={20} />
                Logout
              </button>
            ) : (
              <>
                <button className="btn-secondary">Login</button>
                <button className="btn-primary">Sign Up</button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t">
            <Link to="/" className="block py-2 text-gray-700">Home</Link>
            <Link to="/marketplace" className="block py-2 text-gray-700">Marketplace</Link>
            <Link to="/farmer-dashboard" className="block py-2 text-gray-700">For Farmers</Link>
            <a href="#about" className="block py-2 text-gray-700">About</a>
            <div className="flex gap-2 mt-4">
              <button className="btn-secondary flex-1">Login</button>
              <button className="btn-primary flex-1">Sign Up</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
