import React, { useState, useEffect } from "react";
import axios from "axios";
import AddLaundry from "./AddLaundry";

export default function LaundryPortal() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    revenue: 0,
  });
  const darkMode = false;

  // ✅ Fetch all orders for this laundry
  const fetchOrders = async () => {
    try {
      const laundryEmail = localStorage.getItem("laundryEmail");
      if (!laundryEmail) {
        setError("Laundry not logged in.");
        setLoading(false);
        return;
      }

      const res = await axios.post(
        `http://localhost:5000/api/orders/laundry/${laundryEmail}`
      );

      // ✅ Filter out only "In Progress" orders for the list
      const inProgressOrders = res.data.filter(
        (order) => order.laundryStatus === "In Progress"
      );
      setOrders(inProgressOrders);

      // ✅ Compute stats for dashboard
      const total = res.data.length;
      const pending = res.data.filter(
        (order) => order.laundryStatus === "In Progress"
      ).length;
      const completed = res.data.filter(
        (order) => order.laundryStatus === "Done"
      ).length;
      const revenue = res.data.reduce(
        (sum, order) => sum + (order.totalCost || 0),
        0
      );

      setStats({ total, pending, completed, revenue });
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch orders.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOrderAdded = () => {
    fetchOrders();
  };

  // ✅ Mark order as done (only for paid)
  const markDone = async (id) => {
    try {
      const API_BASE_URL =
        process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";
      await axios.patch(`${API_BASE_URL}/api/orders/${id}/mark-done`);
      fetchOrders();
    } catch (error) {
      console.error("Error marking order as done:", error);
    }
  };

  return (
    <div
      className={`min-h-screen p-4 lg:p-6 transition-colors duration-300 ${
        darkMode
          ? "bg-gray-900 text-gray-100"
          : "bg-gradient-to-br from-gray-50 to-blue-50 text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6 lg:mb-8">
          <div className="text-left">
            <h1 className="text-2xl lg:text-4xl font-bold mb-2 lg:mb-3">
              Laundry Management Portal
            </h1>
            <p className="text-sm lg:text-lg">
              Manage all laundry orders in one place
            </p>
          </div>
        </div>

        {/* ✅ Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 mb-6 lg:mb-8">
          <StatCard
            title="Total Orders"
            value={stats.total}
            color="blue"
            darkMode={darkMode}
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            color="yellow"
            darkMode={darkMode}
          />
          <StatCard
            title="Completed"
            value={stats.completed}
            color="green"
            darkMode={darkMode}
          />
          <StatCard
            title="Revenue"
            value={`₹${stats.revenue}`}
            color="purple"
            darkMode={darkMode}
          />
        </div>

        <div className="flex flex-col xl:flex-row gap-6 lg:gap-8">
          {/* Add Laundry Form */}
          <div className="xl:w-1/3">
            <div
              className={
                darkMode ? "bg-gray-800 rounded-xl shadow-lg p-4" : ""
              }
            >
              <AddLaundry onAdded={handleOrderAdded} />
            </div>
          </div>

          {/* ✅ Orders Table */}
          <div className="xl:w-2/3">
            <div
              className={
                darkMode
                  ? "bg-gray-800 rounded-xl shadow-lg overflow-hidden"
                  : "bg-white rounded-xl shadow-lg overflow-hidden"
              }
            >
              <div
                className={`px-4 lg:px-6 py-4 border-b ${
                  darkMode ? "border-gray-700" : "border-gray-200"
                }`}
              >
                <h2
                  className={`text-lg lg:text-xl font-bold ${
                    darkMode ? "text-blue-200" : "text-gray-800"
                  }`}
                >
                  In Progress Orders
                </h2>
                <p
                  className={`text-xs lg:text-sm ${
                    darkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Only showing ongoing orders
                </p>
              </div>

              <div className="p-3 lg:p-6">
                {loading ? (
                  <div className="text-center py-6">Loading...</div>
                ) : error ? (
                  <div className="text-center text-red-600 py-6">{error}</div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No active (In Progress) orders.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">
                            Customer
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">
                            Items
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">
                            Service
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">
                            Cost
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">
                            Payment
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order._id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium">
                              {order.customerName}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              {order.items.join(", ")}
                            </td>
                            <td className="px-4 py-3">{order.serviceType}</td>
                            <td className="px-4 py-3 font-semibold">
                              ₹{order.totalCost}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                                  order.paymentStatus === "Paid"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                              >
                                {order.paymentStatus}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              {/* ✅ Show button only if payment is Paid */}
                              {order.paymentStatus === "Paid" && (
                                <button
                                  onClick={() => markDone(order._id)}
                                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                                >
                                  Mark Done
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ✅ Simple stat card helper
function StatCard({ title, value, color, darkMode }) {
  const colorClasses = {
    blue: { light: "text-blue-500", dark: "text-blue-400" },
    yellow: { light: "text-yellow-500", dark: "text-yellow-400" },
    green: { light: "text-green-500", dark: "text-green-400" },
    purple: { light: "text-purple-500", dark: "text-purple-400" },
  };

  return (
    <div
      className={`p-4 lg:p-6 rounded-xl shadow-lg border-l-4 ${
        darkMode ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p
            className={`text-xs lg:text-sm font-medium ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {title}
          </p>
          <p
            className={`text-xl lg:text-3xl font-bold ${
              darkMode ? "text-gray-200" : "text-gray-800"
            }`}
          >
            {value}
          </p>
        </div>
        <div
          className={`text-lg lg:text-2xl font-bold ${
            darkMode ? colorClasses[color].dark : colorClasses[color].light
          }`}
        >
          {title.split(" ")[0]}
        </div>
      </div>
    </div>
  );
}
