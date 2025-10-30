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
    revenue: 0
  });
  // Theme revert: use light-mode defaults
  const darkMode = false;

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
    <div className={
      `min-h-screen p-4 lg:p-6 transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-br from-gray-50 to-blue-50 text-gray-900'}`
    }>
      <div className="max-w-7xl mx-auto">
        {/* Header with global theme toggle */}
        <div className="flex justify-between items-center mb-6 lg:mb-8">
          <div className="text-left">
            <h1 className="text-2xl lg:text-4xl font-bold mb-2 lg:mb-3">Laundry Management Portal</h1>
            <p className="text-sm lg:text-lg">Manage all laundry orders in one place</p>
          </div>
          {/* Theme toggle removed during revert */}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 mb-6 lg:mb-8">
          <div className={`${darkMode ? 'bg-gray-800 border-blue-700' : 'bg-white border-blue-500'} p-4 lg:p-6 rounded-xl shadow-lg border-l-4`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs lg:text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Total Orders</p>
                <p className={`text-xl lg:text-3xl font-bold ${darkMode ? 'text-blue-200' : 'text-gray-800'}`}>{stats.total}</p>
              </div>
              <div className={`text-lg lg:text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-500'}`}>Total</div>
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-800 border-yellow-700' : 'bg-white border-yellow-500'} p-4 lg:p-6 rounded-xl shadow-lg border-l-4`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs lg:text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Pending</p>
                <p className={`text-xl lg:text-3xl font-bold ${darkMode ? 'text-yellow-200' : 'text-gray-800'}`}>{stats.pending}</p>
              </div>
              <div className={`text-lg lg:text-2xl font-bold ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`}>Pending</div>
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-800 border-green-700' : 'bg-white border-green-500'} p-4 lg:p-6 rounded-xl shadow-lg border-l-4`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs lg:text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Completed</p>
                <p className={`text-xl lg:text-3xl font-bold ${darkMode ? 'text-green-200' : 'text-gray-800'}`}>{stats.completed}</p>
              </div>
              <div className={`text-lg lg:text-2xl font-bold ${darkMode ? 'text-green-400' : 'text-green-500'}`}>Done</div>
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-800 border-purple-700' : 'bg-white border-purple-500'} p-4 lg:p-6 rounded-xl shadow-lg border-l-4`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs lg:text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Revenue</p>
                <p className={`text-xl lg:text-3xl font-bold ${darkMode ? 'text-purple-200' : 'text-gray-800'}`}>₹{stats.revenue}</p>
              </div>
              <div className={`text-lg lg:text-2xl font-bold ${darkMode ? 'text-purple-400' : 'text-purple-500'}`}>Revenue</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-6 lg:gap-8">
          {/* Add Laundry Form - Fixed width for larger screens */}
          <div className="xl:w-1/3">
            <div className={darkMode ? 'bg-gray-800 rounded-xl shadow-lg p-4' : ''}>
              <AddLaundry onAdded={handleOrderAdded} />
            </div>
          </div>

          {/* Orders Table - Takes remaining space */}
          <div className="xl:w-2/3">
            <div className={darkMode ? 'bg-gray-800 rounded-xl shadow-lg overflow-hidden' : 'bg-white rounded-xl shadow-lg overflow-hidden'}>
              <div className={`px-4 lg:px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <h2 className={`text-lg lg:text-xl font-bold ${darkMode ? 'text-blue-200' : 'text-gray-800'}`}>All Orders</h2>
                <p className={`text-xs lg:text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Recent laundry orders and their status</p>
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
                    <table className={`w-full min-w-[800px] ${darkMode ? 'bg-gray-900' : ''}`}>
                      <thead>
                        <tr className={darkMode ? 'bg-gray-900' : 'bg-gray-50'}>
                          <th className={`px-3 lg:px-4 py-2 lg:py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Customer</th>
                          <th className={`px-3 lg:px-4 py-2 lg:py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Items</th>
                          <th className={`px-3 lg:px-4 py-2 lg:py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Weight</th>
                          <th className={`px-3 lg:px-4 py-2 lg:py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Service</th>
                          <th className={`px-3 lg:px-4 py-2 lg:py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Cost</th>
                          <th className={`px-3 lg:px-4 py-2 lg:py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Token</th>
                          <th className={`px-3 lg:px-4 py-2 lg:py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Status</th>
                          <th className={`px-3 lg:px-4 py-2 lg:py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Action</th>
                        </tr>
                      </thead>
                      <tbody className={darkMode ? 'divide-y divide-gray-800' : 'divide-y divide-gray-200'}>
                        {orders.map((order) => (
                          <tr key={order._id} className={darkMode ? 'hover:bg-gray-800 transition-colors' : 'hover:bg-gray-50 transition-colors'}>
                            <td className={`px-3 lg:px-4 py-3 lg:py-4 ${darkMode ? 'text-gray-200' : ''}`}>
                              <div>
                                <p className={`font-medium text-sm lg:text-base ${darkMode ? 'text-blue-200' : 'text-gray-900'}`}>{order.customerName}</p>
                                <p className={`text-xs lg:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{order.phone}</p>
                              </div>
                            </td>
                            <td className={`px-3 lg:px-4 py-3 lg:py-4`}>
                              <div className="flex flex-wrap gap-1">
                                {order.items.map((item, index) => (
                                  <span key={index} className={`inline-block px-2 py-1 rounded-[25%] text-xs font-medium ${darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'}`}>
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className={`px-3 lg:px-4 py-3 lg:py-4 text-xs lg:text-sm ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                              {order.weight} kg
                              {order.detailedWeights && (
                                <div className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                  {order.detailedWeights.clothesWeight > 0 && `Clothes: ${order.detailedWeights.clothesWeight} `}
                                  {order.detailedWeights.blanketWeight > 0 && `Blanket: ${order.detailedWeights.blanketWeight} `}
                                  {order.detailedWeights.shoesCount > 0 && `Shoes: ${order.detailedWeights.shoesCount}`}
                                </div>
                              )}
                            </td>
                            <td className={`px-3 lg:px-4 py-3 lg:py-4`}>
                              <span className={`inline-block px-2 py-1 rounded-[25%] text-xs font-medium ${darkMode ? 'bg-purple-900 text-purple-200' : 'bg-purple-100 text-purple-800'}`}>
                                {order.serviceType}
                              </span>
                            </td>
                            <td className={`px-3 lg:px-4 py-3 lg:py-4 font-semibold text-sm lg:text-base ${darkMode ? 'text-blue-200' : 'text-gray-900'}`}>₹{order.totalCost}</td>
                            <td className={`px-3 lg:px-4 py-3 lg:py-4`}>
                              <span className={`inline-block px-2 py-1 rounded-[25%] text-xs font-bold font-mono ${darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-50 text-blue-600'}`}>
                                #{order.pickupToken}
                              </span>
                            </td>
                            <td className={`px-3 lg:px-4 py-3 lg:py-4`}>
                              <span className={`inline-block px-2 py-1 rounded-[25%] text-xs font-medium ${order.laundryStatus === "Done" 
                                ? darkMode ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-800'
                                : darkMode ? 'bg-yellow-900 text-yellow-200' : 'bg-yellow-100 text-yellow-800'}`}>
                                {order.laundryStatus === "Done" ? "Done" : "In Progress"}
                              </span>
                            </td>
                            <td className={`px-3 lg:px-4 py-3 lg:py-4`}>
                              {order.laundryStatus !== "Done" && (
                                <button
                                  onClick={() => markDone(order._id)}
                                  className={`inline-flex items-center px-2 lg:px-3 py-1 lg:py-2 border border-transparent text-xs lg:text-sm leading-4 font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${darkMode ? 'text-white bg-green-700 hover:bg-green-800 focus:ring-green-600' : 'text-white bg-green-600 hover:bg-green-700 focus:ring-green-500'}`}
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