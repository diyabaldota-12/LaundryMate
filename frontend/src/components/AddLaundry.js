import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AddLaundry({ onAdded }) {
  const [form, setForm] = useState({
    customerName: "",
    email: "",           // customer email manually entered
    phone: "",
    items: [],
    clothesWeight: "",
    blanketWeight: "",
    shoesCount: "",
    serviceType: "Wash & Fold",
    paymentStatus: "Pending",
  });

  const [message, setMessage] = useState("");
  const [pickupToken, setPickupToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [costBreakdown, setCostBreakdown] = useState({
    clothesCost: 0,
    blanketCost: 0,
    shoesCost: 0,
    totalCost: 0,
    totalWeight: 0
  });

  // Calculate cost breakdown whenever inputs change
  useEffect(() => {
    calculateCostBreakdown();
  }, [form.clothesWeight, form.blanketWeight, form.shoesCount, form.serviceType, form.items]);

  const calculateCostBreakdown = () => {
    let clothesCost = 0;
    let blanketCost = 0;
    let shoesCost = 0;
    let totalWeight = 0;

    if (form.clothesWeight && form.clothesWeight > 0) {
      const weight = parseFloat(form.clothesWeight);
      totalWeight += weight;
      const rate = form.serviceType === "Wash, Fold & Iron" ? 55 : 35;
      clothesCost = rate * weight;
    }

    if (form.blanketWeight && form.blanketWeight > 0) {
      const weight = parseFloat(form.blanketWeight);
      totalWeight += weight;
      blanketCost = 80 * weight;
    }

    if (form.shoesCount && form.shoesCount > 0) {
      const count = parseInt(form.shoesCount);
      shoesCost = 100 * count;
    }

    const totalCost = clothesCost + blanketCost + shoesCost;

    setCostBreakdown({
      clothesCost: Math.round(clothesCost),
      blanketCost: Math.round(blanketCost),
      shoesCost: Math.round(shoesCost),
      totalCost: Math.round(totalCost),
      totalWeight: parseFloat(totalWeight.toFixed(2))
    });
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  };

  const handlePhoneChange = (e) => {
    const formattedPhone = e.target.value.replace(/\D/g, '').slice(0, 10);
    setForm({ ...form, phone: formattedPhone });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email) {
      setMessage("Please enter customer email.");
      return;
    }

    if (!validatePhone(form.phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!form.clothesWeight && !form.blanketWeight && !form.shoesCount) {
      setMessage("Please enter weight for at least one item type.");
      return;
    }

    const laundryEmail = localStorage.getItem("laundryEmail");
    if (!laundryEmail) {
      setMessage("Laundry not logged in.");
      return;
    }

    const items = [];
    if (form.clothesWeight && form.clothesWeight > 0) items.push("Clothes");
    if (form.blanketWeight && form.blanketWeight > 0) items.push("Blanket/Bedsheet");
    if (form.shoesCount && form.shoesCount > 0) items.push("Sport Shoes");

    setLoading(true);
    setMessage("");

    try {
      const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

      const res = await axios.post(`${API_BASE_URL}/api/orders/create-order`, {
        ...form,
        laundryEmail,        // automatically added
        items,
        weight: costBreakdown.totalWeight,
        totalCost: costBreakdown.totalCost
      });

      setPickupToken(res.data.order.pickupToken);
      setMessage(`Order created successfully! 🎉 Total Cost: ₹${costBreakdown.totalCost}`);

      setForm({
        customerName: "",
        email: "",
        phone: "",
        items: [],
        clothesWeight: "",
        blanketWeight: "",
        shoesCount: "",
        serviceType: "Wash & Fold",
        paymentStatus: "Pending",
      });

      setCostBreakdown({
        clothesCost: 0,
        blanketCost: 0,
        shoesCost: 0,
        totalCost: 0,
        totalWeight: 0
      });

      if (onAdded) onAdded();

      setTimeout(() => {
        setMessage("");
        setPickupToken(null);
      }, 5000);

    } catch (err) {
      console.log(err);
      setMessage(err.response?.data?.message || "Error creating order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 border rounded-xl w-[400px] shadow-lg bg-white border-gray-200">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Add New Laundry Order</h2>
        <p className="text-gray-600 text-sm">Fill in the details below to create a new order</p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {/* Customer Name */}
        <input
          type="text"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded-lg"
        />

        {/* Customer Email */}
        <input
          type="email"
          placeholder="Customer Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded-lg"
        />

        {/* Phone Number */}
        <input
          type="text"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handlePhoneChange}
          maxLength={10}
          required
          className="w-full p-3 border border-gray-300 rounded-lg"
        />

        {/* Service Type */}
        <select
          value={form.serviceType}
          onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg"
        >
          <option value="Wash & Fold">Wash & Fold (₹35/kg for clothes)</option>
          <option value="Wash, Fold & Iron">Wash, Fold & Iron (₹55/kg for clothes)</option>
        </select>

        {/* Weights */}
        <input
          type="number"
          min="0"
          step="0.1"
          placeholder="Clothes Weight (kg)"
          value={form.clothesWeight}
          onChange={(e) => setForm({ ...form, clothesWeight: e.target.value })}
          className="w-full p-2 border border-blue-300 rounded"
        />

        <input
          type="number"
          min="0"
          step="0.1"
          placeholder="Blanket/Bedsheet Weight (kg)"
          value={form.blanketWeight}
          onChange={(e) => setForm({ ...form, blanketWeight: e.target.value })}
          className="w-full p-2 border border-green-300 rounded"
        />

        <input
          type="number"
          min="0"
          step="1"
          placeholder="Number of Shoes Pairs"
          value={form.shoesCount}
          onChange={(e) => setForm({ ...form, shoesCount: e.target.value })}
          className="w-full p-2 border border-purple-300 rounded"
        />

        <select
          value={form.paymentStatus}
          onChange={(e) => setForm({ ...form, paymentStatus: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg"
        >
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
        </select>

        <button
          type="submit"
          disabled={loading || costBreakdown.totalCost === 0}
          className={`w-full py-3 px-4 rounded-lg font-semibold text-white ${loading || costBreakdown.totalCost === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {loading ? "Creating Order..." : `Add Order - ₹${costBreakdown.totalCost}`}
        </button>
      </form>

      {message && (
        <p className={`mt-4 text-center font-medium ${message.includes("successfully") ? "text-green-600" : "text-red-600"}`}>
          {message}
        </p>
      )}

      {pickupToken && (
        <div className="mt-4 bg-blue-50 p-3 rounded text-center">
          Pickup Token: <strong>{pickupToken}</strong>
        </div>
      )}
    </div>
  );
}
