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
  const customerEmail = localStorage.getItem("userEmail");

  useEffect(() => {
    if (!token || !customerEmail) return;

    // ✅ Fetch customer's orders
    axios
      .get("http://localhost:5000/api/customer/my-orders", {
        params: { email: customerEmail },
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Error fetching orders:", err));

    // ✅ Fetch available laundries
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
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  // ✅ Load Razorpay Script dynamically
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // ✅ Handle Payment
  const handlePayment = async (orderData) => {
    const res = await loadRazorpayScript();
    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    try {
      // 1️⃣ Create order in backend
      const { data: order } = await axios.post(
        "http://localhost:5000/api/payment/create-order",
        { totalCost: orderData.totalCost, _id: orderData._id }
      );

      // 2️⃣ Razorpay options
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID, // from your .env file
        amount: order.amount,
        currency: order.currency,
        name: "LaundryMate",
        description: "Laundry Service Payment",
        order_id: order.id,
        handler: async function (response) {
          try {
            // 3️⃣ Verify payment with backend
            await axios.post("http://localhost:5000/api/payment/verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: orderData._id, // MongoDB order ID
            });

            alert("Payment successful and order updated!");
            window.location.reload();
          } catch (error) {
            console.error("Verification failed:", error);
            alert("Payment verification failed!");
          }
        },
        prefill: {
          name: "Customer",
          email: localStorage.getItem("laundryEmail"),
        },
        theme: {
          color: "#e4b0a6",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment initiation failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Top Navbar */}
      <div className="bg-[#e4b0a6] flex justify-between items-center px-8 py-4 shadow-md">
        <h1 className="text-3xl font-bold text-white">Customer Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-white text-[#e4b0a6] px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
        >
          Logout
        </button>
      </div>

      <div className="p-8">
        {/* ✅ My Orders */}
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
                    <span
                      className={`font-medium ${
                        order.paymentStatus === "Paid"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {order.paymentStatus || "Pending"}
                    </span>
                  </p>
                  {order.paymentStatus !== "Paid" && (
                    <button
                      onClick={() => handlePayment(order)}
                      className="bg-[#e4b0a6] text-white px-4 py-2 mt-3 rounded hover:bg-[#d69b8f]"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ✅ Available Laundries */}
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
  
  );
}
