import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = ({ user }) => {
  const location = useLocation();
  const { logout } = useAuth();

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen w-64 bg-white border-r border-gray-200 p-4">
      <div className="mb-8">
        <div className="h-20 w-20 rounded-full bg-[#e4b0a6] mx-auto mb-4 flex items-center justify-center">
          <span className="text-2xl text-white font-bold">
            {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}
          </span>
        </div>
        <h2 className="text-lg font-semibold text-center text-gray-800">{user?.name || 'User'}</h2>
        <p className="text-sm text-center text-gray-500">{user?.email}</p>
        <p className="text-xs text-center text-gray-400 mt-1 capitalize">{user?.type?.replace('_', ' ')}</p>
      </div>

      <nav className="space-y-2">
        {user?.type === 'laundry_person' ? (
          <>
            <Link
              to="/laundry-portal"
              className={`block px-4 py-2 rounded-lg transition-colors ${
                isActivePath('/laundry-portal')
                  ? 'bg-[#e4b0a6] text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/analytics"
              className={`block px-4 py-2 rounded-lg transition-colors ${
                isActivePath('/analytics')
                  ? 'bg-[#e4b0a6] text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Analytics
            </Link>
          </>
        ) : (
          <Link
            to="/customer-dashboard"
            className={`block px-4 py-2 rounded-lg transition-colors ${
              isActivePath('/customer-dashboard')
                ? 'bg-[#e4b0a6] text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            My Orders
          </Link>
        )}

        {/* Profile Section */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="px-4 py-2">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Profile Details</h3>
            {user?.type === 'laundry_person' ? (
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-500">Shop Name:</span> {user?.shopName}</p>
                <p><span className="text-gray-500">Phone:</span> {user?.phone}</p>
                <p><span className="text-gray-500">Address:</span> {user?.address}</p>
                <p><span className="text-gray-500">Hours:</span> {user?.openingHours}</p>
              </div>
            ) : (
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-500">Name:</span> {user?.name}</p>
                <p><span className="text-gray-500">Email:</span> {user?.email}</p>
              </div>
            )}
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full mt-8 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left"
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;