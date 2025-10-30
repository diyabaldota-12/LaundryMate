import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from '../contexts/AuthContext';

export default function CustomerDashboard() {
  const [orders, setOrders] = useState([]);
  const [laundries, setLaundries] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  const token = localStorage.getItem("token");
  const customerEmail = localStorage.getItem("laundryEmail");

  useEffect(() => {
    if (!token || !customerEmail) return;

    // Fetch customer’s orders
    axios
      .get("http://localhost:5000/api/customer/my-orders", {
        params: { email: customerEmail },
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Error fetching orders:", err));

    // Fetch all laundries
    axios
      .get("http://localhost:5000/api/customer/laundries")
      .then((res) => {
        console.log("Fetched laundries:", res.data);
        setLaundries(res.data);
      })
      .catch((err) => console.error("Error fetching laundries:", err));
  }, [token, customerEmail]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("laundryEmail");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} />
      <div className="flex-1 bg-gray-50">

      <div className="p-8">
        {/* ✅ My Orders Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">
            My Laundry Orders
          </h2>

          {orders.length === 0 ? (
            <p className="text-gray-500">No orders found.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
                >
                  <h3 className="text-lg font-semibold text-[#e4b0a6] mb-2">
                    {order.serviceType}
                  </h3>
                  <p className="text-gray-600">
                    <strong>Items:</strong> {order.items.join(", ")}
                  </p>
                  <p className="text-gray-600">
                    <strong>Weight:</strong> {order.weight} kg
                  </p>
                  <p className="text-gray-600">
                    <strong>Cost:</strong> ₹{order.totalCost}
                  </p>
                  <p className="text-gray-600">
                    <strong>Status:</strong>{" "}
                    <span className="font-medium text-blue-600">
                      {order.laundryStatus}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ✅ Available Laundries Section */}
        <section>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">
            Available Laundries
          </h2>

          {laundries.length === 0 ? (
            <p className="text-gray-500">No laundries found.</p>
          ) : (
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400">
              {laundries.map((laundry) => (
                <div
                  key={laundry._id}
                  className="min-w-[250px] bg-white rounded-2xl shadow hover:shadow-lg transition cursor-pointer"
                  onClick={() => navigate(`/laundry/${laundry._id}`)}
                >
                  <img
                    src={laundry.imageUrl || 'https://via.placeholder.com/400x300?text=Laundry+Shop'}
                    alt={laundry.shopName}
                    className="w-full h-48 object-cover rounded-t-2xl"
                    onError={(e) => {
                      console.log('Image failed to load:', laundry.imageUrl);
                      e.target.src = 'https://via.placeholder.com/400x300?text=Laundry+Shop';
                    }}
                  />
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold text-[#e4b0a6]">
                      {laundry.shopName}
                    </h3>
                    <p className="text-gray-600 text-sm">{laundry.name}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      </div>
    </div>
  );
}
