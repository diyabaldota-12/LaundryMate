import React, { useState, useEffect } from "react";
import axios from "axios";
import AddLaundry from "./AddLaundry";
import Sidebar from "./Sidebar";
import { useAuth } from "../contexts/AuthContext";

export default function LaundryPortal() {
  const [showTimingModal, setShowTimingModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [timingForm, setTimingForm] = useState({
    status: 'open',
    message: '',
    updatedOpeningHours: '',
    expectedOpenTime: ''
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    revenue: 0
  });
  // Theme revert: use light-mode defaults
  const { user } = useAuth();
  const darkMode = false; // Fixed theme to light mode

  // Fetch all orders
  const fetchOrders = async () => {
  try {
    const laundryEmail = localStorage.getItem("laundryEmail");
    if (!laundryEmail) {
      setError("Laundry not logged in.");
      setLoading(false);
      return;
    }

    const res = await axios.post(`http://localhost:5000/api/orders/laundry/${laundryEmail}`);
    setOrders(res.data);

    // Calculate stats
    const total = res.data.length;
    const pending = res.data.filter(order => order.laundryStatus === "In Progress").length;
    const completed = res.data.filter(order => order.laundryStatus === "Done").length;
    const revenue = res.data.reduce((sum, order) => sum + (order.totalCost || 0), 0);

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

  // Refresh orders after adding new one
  const handleOrderAdded = () => {
    fetchOrders();
  };

  // Mark order as done
  const markDone = async (id) => {
    try {
      const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
      await axios.patch(`${API_BASE_URL}/api/orders/${id}/mark-done`);
      fetchOrders();
    } catch (error) {
      console.error("Error marking order as done:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar user={user} />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6 lg:mb-8">
              <h1 className="text-2xl lg:text-4xl font-bold mb-2 lg:mb-3 text-gray-800">Laundry Management Portal</h1>
              <p className="text-sm lg:text-lg text-gray-600">Manage all laundry orders in one place</p>
            </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 mb-6 lg:mb-8">
          <div className="bg-white p-4 lg:p-6 rounded-xl shadow-lg border-l-4 border-[#e4b0a6]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs lg:text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-xl lg:text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <div className="text-lg lg:text-2xl font-bold text-[#e4b0a6]">Total</div>
            </div>
          </div>
          <div className="bg-white p-4 lg:p-6 rounded-xl shadow-lg border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs lg:text-sm font-medium text-gray-600">Pending</p>
                <p className="text-xl lg:text-3xl font-bold text-gray-800">{stats.pending}</p>
              </div>
              <div className="text-lg lg:text-2xl font-bold text-yellow-500">Pending</div>
            </div>
          </div>
          <div className="bg-white p-4 lg:p-6 rounded-xl shadow-lg border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs lg:text-sm font-medium text-gray-600">Completed</p>
                <p className="text-xl lg:text-3xl font-bold text-gray-800">{stats.completed}</p>
              </div>
              <div className="text-lg lg:text-2xl font-bold text-green-500">Done</div>
            </div>
          </div>
          <div className="bg-white p-4 lg:p-6 rounded-xl shadow-lg border-l-4 border-[#e4b0a6]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs lg:text-sm font-medium text-gray-600">Revenue</p>
                <p className="text-xl lg:text-3xl font-bold text-gray-800">₹{stats.revenue}</p>
              </div>
              <div className="text-lg lg:text-2xl font-bold text-[#e4b0a6]">Revenue</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-6 lg:gap-8">
          {/* Add Laundry Form - Fixed width for larger screens */}
          <div className="xl:w-1/3">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="mb-6">
                <button
                  onClick={() => setShowTimingModal(true)}
                  className="w-full py-3 px-4 rounded-lg font-medium text-white bg-[#e4b0a6] hover:bg-[#d89f95] transition-colors"
                >
                  Update Laundry Timing
                </button>
              </div>
              <AddLaundry onAdded={handleOrderAdded} />
            </div>

            {/* Timing Update Modal */}
            {showTimingModal && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
                  <h2 className="text-xl font-bold mb-4 text-gray-800">
                    Update Laundry Timing
                  </h2>
                  
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      const laundryEmail = localStorage.getItem("laundryEmail");
                      console.log("Submitting timing update:", { ...timingForm, email: laundryEmail });
                      
                      const response = await axios.post(`http://localhost:5000/api/laundry/timing-update`, {
                        ...timingForm,
                        email: laundryEmail
                      });
                      
                      console.log("Timing update response:", response.data);
                      setShowTimingModal(false);
                      alert("Timing updated successfully!");
                    } catch (error) {
                      console.error('Error updating timing:', error.response?.data || error.message);
                      alert(error.response?.data?.message || "Error updating timing");
                    }
                  }}>
                    <div className="space-y-4">
                      <div>
                        <label className={`block mb-2 text-sm font-medium ${
                          darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          Status
                        </label>
                        <select
                          value={timingForm.status}
                          onChange={(e) => setTimingForm({
                            ...timingForm,
                            status: e.target.value
                          })}
                          className="w-full p-2 border rounded-lg bg-white text-gray-800"
                        >
                          <option value="open">Open</option>
                          <option value="closed">Closed</option>
                          <option value="delayed">Delayed Opening</option>
                        </select>
                      </div>

                      <div>
                        <label className={`block mb-2 text-sm font-medium ${
                          darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          Message (Optional)
                        </label>
                        <input
                          type="text"
                          value={timingForm.message}
                          onChange={(e) => setTimingForm({
                            ...timingForm,
                            message: e.target.value
                          })}
                          placeholder="E.g., Closed for maintenance"
                          className="w-full p-2 border rounded-lg"
                        />
                      </div>

                      <div>
                        <label className={`block mb-2 text-sm font-medium ${
                          darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          Updated Opening Hours (Optional)
                        </label>
                        <input
                          type="text"
                          value={timingForm.updatedOpeningHours}
                          onChange={(e) => setTimingForm({
                            ...timingForm,
                            updatedOpeningHours: e.target.value
                          })}
                          placeholder="E.g., 9 AM - 6 PM"
                          className="w-full p-2 border rounded-lg"
                        />
                      </div>

                      {timingForm.status !== 'open' && (
                        <div>
                          <label className={`block mb-2 text-sm font-medium ${
                            darkMode ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            Expected Open Time
                          </label>
                          <input
                            type="datetime-local"
                            value={timingForm.expectedOpenTime}
                            onChange={(e) => setTimingForm({
                              ...timingForm,
                              expectedOpenTime: e.target.value
                            })}
                            className="w-full p-2 border rounded-lg"
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                      <button
                        type="button"
                        onClick={() => setShowTimingModal(false)}
                        className={`px-4 py-2 rounded-lg ${
                          darkMode 
                            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        }`}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                      >
                        Update Timing
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>

          {/* Orders Table */}
          <div className="xl:w-2/3">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="px-4 lg:px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg lg:text-xl font-bold text-gray-800">All Orders</h2>
                <p className="text-xs lg:text-sm text-gray-600">Recent laundry orders and their status</p>
              </div>
              <div className="p-3 lg:p-6">
                {loading ? (
                  <div className="text-center py-6 lg:py-8">
                    <div className={`animate-spin rounded-full h-10 lg:h-12 w-10 lg:w-12 border-b-2 ${darkMode ? 'border-blue-400' : 'border-blue-500'} mx-auto`}></div>
                    <p className={`mt-3 lg:mt-4 text-sm lg:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Loading orders...</p>
                  </div>
                ) : error ? (
                  <div className={`text-center py-6 lg:py-8 rounded-lg text-sm lg:text-base ${darkMode ? 'text-red-300 bg-gray-900 border border-red-400' : 'text-red-600 bg-red-50'}`}>
                    Error: {error}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-8 lg:py-12">
                    <div className={`text-4xl lg:text-6xl mb-3 lg:mb-4 font-bold ${darkMode ? 'text-blue-400' : 'text-blue-400'}`}>No Orders</div>
                    <h3 className={`text-lg lg:text-xl font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>No orders yet</h3>
                    <p className={`text-sm lg:text-base ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Create your first laundry order to get started</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Weight</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cost</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Token</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {orders.map((order) => (
                          <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <div>
                                <p className="font-medium text-sm text-gray-900">{order.customerName}</p>
                                <p className="text-sm text-gray-500">{order.phone}</p>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-wrap gap-1">
                                {order.items.map((item, index) => (
                                  <span key={index} className="inline-block px-2 py-1 rounded-lg text-xs font-medium bg-[#fdf1ef] text-[#e4b0a6]">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {order.weight} kg
                              {order.detailedWeights && (
                                <div className="text-xs mt-1 text-gray-500">
                                  {order.detailedWeights.clothesWeight > 0 && `Clothes: ${order.detailedWeights.clothesWeight} `}
                                  {order.detailedWeights.blanketWeight > 0 && `Blanket: ${order.detailedWeights.blanketWeight} `}
                                  {order.detailedWeights.shoesCount > 0 && `Shoes: ${order.detailedWeights.shoesCount}`}
                                </div>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-block px-2 py-1 rounded-lg text-xs font-medium bg-purple-100 text-purple-800">
                                {order.serviceType}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-semibold text-gray-900">₹{order.totalCost}</td>
                            <td className="px-6 py-4">
                              <span className="inline-block px-2 py-1 rounded-lg text-xs font-bold font-mono bg-blue-50 text-blue-600">
                                #{order.pickupToken}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-block px-2 py-1 rounded-lg text-xs font-medium ${
                                order.laundryStatus === "Done"
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {order.laundryStatus === "Done" ? "Done" : "In Progress"}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              {order.laundryStatus !== "Done" && (
                                <button
                                  onClick={() => markDone(order._id)}
                                  className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-lg text-white bg-[#e4b0a6] hover:bg-[#d89f95] transition-colors"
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