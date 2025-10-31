import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";

const Sidebar = ({ user }) => {
  const location = useLocation();
  const { logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isActivePath = (path) => location.pathname === path;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userEmail = localStorage.getItem("userEmail");
        if (!userEmail) return;

        const response = await axios.get(
          `http://localhost:5000/api/customer/laundries/${userEmail}`
        );
        setProfile(response.data);
      } catch (err) {
        console.error("Error fetching laundry profile:", err);
        setError("Failed to load profile details");
      } finally {
        setLoading(false);
      }
    };

    if (user?.type === "laundry_person") fetchProfile();
  }, [user]);

  return (
    <div className="min-h-screen w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
      {/* 🧺 Avatar + User Info */}
      <div className="mb-8 text-center">
        <div className="h-20 w-20 rounded-full bg-[#e4b0a6] mx-auto mb-4 flex items-center justify-center">
          <span className="text-2xl text-white font-bold">
            {user?.name?.[0]?.toUpperCase() ||
              user?.email?.[0]?.toUpperCase() ||
              "?"}
          </span>
        </div>
        <h2 className="text-lg font-semibold text-gray-800">
          {user?.name || "User"}
        </h2>
        <p className="text-sm text-gray-500">{user?.email}</p>
        <p className="text-xs text-gray-400 mt-1 capitalize">
          {user?.type?.replace("_", " ")}
        </p>
      </div>

      {/* 🧭 Navigation Links */}
      <nav className="space-y-2 flex-1">
        {user?.type === "laundry_person" ? (
          <>
            <Link
              to="/laundry-portal"
              className={`block px-4 py-2 rounded-lg transition-colors ${
                isActivePath("/laundry-portal")
                  ? "bg-[#e4b0a6] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/analytics"
              className={`block px-4 py-2 rounded-lg transition-colors ${
                isActivePath("/analytics")
                  ? "bg-[#e4b0a6] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Analytics
            </Link>
          </>
        ) : (
          <Link
            to="/customer-dashboard"
            className={`block px-4 py-2 rounded-lg transition-colors ${
              isActivePath("/customer-dashboard")
                ? "bg-[#e4b0a6] text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            My Orders
          </Link>
        )}

        {/* 🪪 Profile Details */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="px-4 py-2">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Profile Details
            </h3>

            {user?.type === "laundry_person" ? (
              loading ? (
                <p className="text-sm text-gray-500 italic">Loading...</p>
              ) : error ? (
                <p className="text-sm text-red-500 italic">{error}</p>
              ) : profile ? (
                <div className="space-y-2 text-sm text-gray-700">
                  <p>
                    <span className="text-gray-500 font-medium">Shop Name:</span>{" "}
                    {profile.shopName || "N/A"}
                  </p>
                  <p>
                    <span className="text-gray-500 font-medium">Phone:</span>{" "}
                    {profile.phone || "N/A"}
                  </p>
                  <p>
                    <span className="text-gray-500 font-medium">Address:</span>{" "}
                    {profile.address || "N/A"}
                  </p>
                  <p>
                    <span className="text-gray-500 font-medium">Hours:</span>{" "}
                    {profile.openingHours || "N/A"}
                  </p>

                  {profile.imageUrl && (
                    <div className="mt-3">
                      <img
                        src={profile.imageUrl}
                        alt="Shop"
                        className="w-20 h-20 object-cover rounded-lg border"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">No profile found.</p>
              )
            ) : (
              <div className="space-y-2 text-sm text-gray-700">
                <p>
                  <span className="text-gray-500 font-medium">Name:</span>{" "}
                  {user?.name}
                </p>
                <p>
                  <span className="text-gray-500 font-medium">Email:</span>{" "}
                  {user?.email}
                </p>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* 🚪 Logout */}
      <button
        onClick={logout}
        className="w-full mt-6 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
