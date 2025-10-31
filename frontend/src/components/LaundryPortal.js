import React, { useState, useEffect } from "react";
import axios from "axios";
import AddLaundry from "./AddLaundry";
import Sidebar from "./Sidebar";
import { useAuth } from "../contexts/AuthContext";

export default function LaundryPortal() {
  const [showTimingModal, setShowTimingModal] = useState(false);
  const [timingForm, setTimingForm] = useState({
    status: "open",
    message: "",
    updatedOpeningHours: "",
    expectedOpenTime: "",
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    revenue: 0,
  });
  const { user } = useAuth();


  // ✅ Fetch all orders for this laundry
  const fetchOrders = async () => {
    try {
      const userEmail =
        user?.email ||
        localStorage.getItem("userEmail") ||
        localStorage.getItem("laundryEmail");

      if (!userEmail) {
        setError("Laundry not logged in.");
        setLoading(false);
        return;
      }

      const res = await axios.post(
        `http://localhost:5000/api/orders/laundry/${userEmail}`
      );
      setOrders(res.data);

      // Compute stats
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

  // ✅ Triggered when a new order is added
  const handleOrderAdded = () => {
    fetchOrders();
  };

  // ✅ Mark order as Done (only if Paid)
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

  useEffect(() => {
    fetchOrders();
  }, []);

  const inProgressOrders = orders.filter(
    (order) => order.laundryStatus === "In Progress"
  );

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <Sidebar user={user} />

      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Laundry Management Portal</h1>
            <p className="text-gray-600">
              Manage all laundry orders and shop details here.
            </p>
          </div>


          {/* ✅ Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Orders" value={stats.total} color="blue" />
            <StatCard title="Pending" value={stats.pending} color="yellow" />
            <StatCard title="Completed" value={stats.completed} color="green" />
            <StatCard title="Revenue" value={`₹${stats.revenue}`} color="purple" />
          </div>

          <div className="flex flex-col xl:flex-row gap-8">
            {/* Left Column */}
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

              {/* ✅ Timing Modal */}
              {showTimingModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
                    <h2 className="text-xl font-bold mb-4 text-gray-800">
                      Update Laundry Timing
                    </h2>

                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        try {
                          const userEmail =
                            user?.email ||
                            localStorage.getItem("userEmail") ||
                            localStorage.getItem("laundryEmail");

                          await axios.post(
                            `http://localhost:5000/api/laundry/timing-update`,
                            { ...timingForm, email: userEmail }
                          );
                          setShowTimingModal(false);
                          alert("Timing updated successfully!");
                        } catch (error) {
                          console.error("Error updating timing:", error);
                          alert("Error updating timing");
                        }
                      }}
                    >
                      <div className="space-y-4">
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-700">
                            Status
                          </label>
                          <select
                            value={timingForm.status}
                            onChange={(e) =>
                              setTimingForm({ ...timingForm, status: e.target.value })
                            }
                            className="w-full p-2 border rounded-lg bg-white text-gray-800"
                          >
                            <option value="open">Open</option>
                            <option value="closed">Closed</option>
                            <option value="delayed">Delayed Opening</option>
                          </select>
                        </div>

                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-700">
                            Message (Optional)
                          </label>
                          <input
                            type="text"
                            value={timingForm.message}
                            onChange={(e) =>
                              setTimingForm({ ...timingForm, message: e.target.value })
                            }
                            placeholder="E.g., Closed for maintenance"
                            className="w-full p-2 border rounded-lg"
                          />
                        </div>

                        {timingForm.status !== "open" && (
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                              Expected Open Time
                            </label>
                            <input
                              type="datetime-local"
                              value={timingForm.expectedOpenTime}
                              onChange={(e) =>
                                setTimingForm({
                                  ...timingForm,
                                  expectedOpenTime: e.target.value,
                                })
                              }
                              className="w-full p-2 border rounded-lg"
                            />
                          </div>
                        )}
                      </div>

                      <div className="mt-6 flex justify-end space-x-3">
                        <button
                          type="button"
                          onClick={() => setShowTimingModal(false)}
                          className="px-4 py-2 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300"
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

            {/* ✅ Orders Section */}
            <div className="xl:w-2/3">
              <OrdersTable
                orders={orders}
                loading={loading}
                error={error}
                markDone={markDone}
              />

              {/* In Progress Section */}
              <div className="bg-white mt-8 rounded-xl shadow-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-800">
                    In Progress Orders
                  </h2>
                  <p className="text-sm text-gray-600">
                    Currently active laundry jobs
                  </p>
                </div>
                <div className="p-6">
                  {inProgressOrders.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">
                      No ongoing orders.
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {inProgressOrders.map((order) => (
                        <li
                          key={order._id}
                          className="p-4 bg-gray-50 rounded-lg flex justify-between items-center"
                        >
                          <div>
                            <p className="font-medium">
                              {order.customerName} — {order.serviceType}
                            </p>
                            <p className="text-sm text-gray-600">
                              ₹{order.totalCost}
                            </p>
                          </div>
                          {order.paymentStatus === "Paid" && (
                            <button
                              onClick={() => markDone(order._id)}
                              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                            >
                              Mark Done
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ✅ Reusable Components
function StatCard({ title, value, color }) {
  const colorClasses = {
    blue: "text-blue-500",
    yellow: "text-yellow-500",
    green: "text-green-500",
    purple: "text-purple-500",
  };
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-gray-100">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className={`text-2xl font-bold ${colorClasses[color]}`}>{value}</p>
    </div>
  );
}

function OrdersTable({ orders, loading, error, markDone }) {
  if (loading) return <div className="text-center py-6">Loading orders...</div>;
  if (error) return <div className="text-center text-red-600 py-6">{error}</div>;
  if (!orders.length)
    return <div className="text-center text-gray-500 py-6">No orders found.</div>;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">All Orders</h2>
        <p className="text-sm text-gray-600">View and manage all laundry orders</p>
      </div>

      <div className="p-6 overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50">
            <tr>
              {["Customer", "Items", "Service", "Cost", "Payment", "Status", "Action"].map(
                (header) => (
                  <th
                    key={header}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order._id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-900">
                  {order.customerName}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {order.items.join(", ")}
                </td>
                <td className="px-6 py-4">{order.serviceType}</td>
                <td className="px-6 py-4 font-semibold">₹{order.totalCost}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      order.paymentStatus === "Paid"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {order.paymentStatus || "Unpaid"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      order.laundryStatus === "Done"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {order.laundryStatus}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {order.paymentStatus === "Paid" &&
                    order.laundryStatus !== "Done" && (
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
    </div>
  );
}
