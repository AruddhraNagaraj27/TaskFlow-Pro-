// src/components/Navbar.jsx
import React from 'react';
import { LogOut, CheckSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <CheckSquare className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">TaskFlow Pro</span>
          </div>

          {/* User Info */}
          {user && (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-white font-semibold">{user.name}</p>
                <p className="text-blue-100 text-sm">{user.email}</p>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
