import React, { useEffect, useState } from "react";
import axios from "axios";

export default function LaundryDashboard() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:5000/api/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const markDone = async (id) => {
    await axios.patch(`http://localhost:5000/api/orders/${id}/mark-done`);
    fetchOrders();
  };

  return (
    <div className="p-4" id="laundry-dashboard">
      <h2 className="text-2xl font-bold mb-4">Laundry Orders</h2>
      <table className="min-w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Phone</th>
            <th className="border px-2 py-1">Items</th>
            <th className="border px-2 py-1">Weight (kg)</th>
            <th className="border px-2 py-1">Service</th>
            <th className="border px-2 py-1">Cost (₹)</th>
            <th className="border px-2 py-1">Token</th>
            <th className="border px-2 py-1">Payment</th>
            <th className="border px-2 py-1">Status</th>
            <th className="border px-2 py-1">Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id} className="text-center">
              <td className="border px-2 py-1">{order.customerName}</td>
              <td className="border px-2 py-1">{order.phone}</td>
              <td className="border px-2 py-1">{order.items.join(", ")}</td>
              <td className="border px-2 py-1">{order.weight}</td>
              <td className="border px-2 py-1">{order.serviceType}</td>
              <td className="border px-2 py-1">{order.totalCost}</td>
              <td className="border px-2 py-1">{order.pickupToken}</td>
              <td className="border px-2 py-1">{order.paymentStatus}</td>
              <td className="border px-2 py-1">{order.laundryStatus}</td>
              <td className="border px-2 py-1">
                {order.laundryStatus !== "Done" && (
                  <button
                    onClick={() => markDone(order._id)}
                    className="bg-green-600 text-white px-2 py-1 rounded"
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
  );
}
