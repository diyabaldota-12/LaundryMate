import React, { useState } from "react";
import axios from "axios";

export default function CreateOrder() {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    items: "",
    weight: "",
    serviceType: "Wash & Fold",
  });

  const [token, setToken] = useState(null);
  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/orders/create-order", {
        ...formData,
        items: formData.items.split(",").map((i) => i.trim()),
        paymentStatus: "Pending",
      });

      setToken(res.data.pickupToken);
      setMessage("Order created successfully!");
      setFormData({
        customerName: "",
        phone: "",
        items: "",
        weight: "",
        serviceType: "Wash & Fold",
      });
    } catch (error) {
      console.error("Order creation error:", error);
      setMessage(error.response?.data?.message || "Failed to create order.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
          Create Laundry Order
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="customerName"
            placeholder="Customer Name"
            value={formData.customerName}
            onChange={handleChange}
            className="p-2 border rounded"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="p-2 border rounded"
            required
          />

          <input
            type="text"
            name="items"
            placeholder="Items (comma separated, e.g. Clothes, Blanket)"
            value={formData.items}
            onChange={handleChange}
            className="p-2 border rounded"
            required
          />

          <input
            type="number"
            name="weight"
            placeholder="Weight (kg)"
            value={formData.weight}
            onChange={handleChange}
            className="p-2 border rounded"
            min="0.1"
            step="0.1"
            required
          />

          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            className="p-2 border rounded"
          >
            <option value="Wash & Fold">Wash & Fold</option>
            <option value="Wash, Fold & Iron">Wash, Fold & Iron</option>
          </select>

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-200"
          >
            Create Order
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-center font-medium ${
              message.includes("successfully")
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        {token && (
          <div className="mt-4 bg-green-100 text-green-800 p-3 rounded text-center font-semibold">
            Pickup Token: <span className="font-bold">{token}</span>
          </div>
        )}
      </div>
    </div>
  );
}
