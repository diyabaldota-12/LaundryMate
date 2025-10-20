import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AddLaundry({ onAdded }) {
  const [form, setForm] = useState({
    customerName: "",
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

    // Calculate clothes cost
    if (form.clothesWeight && form.clothesWeight > 0) {
      const weight = parseFloat(form.clothesWeight);
      totalWeight += weight;
      const rate = form.serviceType === "Wash, Fold & Iron" ? 55 : 35;
      clothesCost = rate * weight;
    }

    // Calculate blanket cost
    if (form.blanketWeight && form.blanketWeight > 0) {
      const weight = parseFloat(form.blanketWeight);
      totalWeight += weight;
      blanketCost = 80 * weight;
    }

    // Calculate shoes cost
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

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate at least one item type is selected
    if (!form.clothesWeight && !form.blanketWeight && !form.shoesCount) {
      setMessage("Please enter weight for at least one item type.");
      return;
    }

    // Validate phone number
    if (!validatePhone(form.phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    console.log("Submitting order data:", form);
    setLoading(true);
    setMessage("");

    try {
      const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
      
      // Prepare items array for backend
      const items = [];
      if (form.clothesWeight && form.clothesWeight > 0) items.push("Clothes");
      if (form.blanketWeight && form.blanketWeight > 0) items.push("Blanket/Bedsheet");
      if (form.shoesCount && form.shoesCount > 0) items.push("Sport Shoes");

      const res = await axios.post(
        `${API_BASE_URL}/api/orders/create-order`,
        {
          ...form,
          items: items,
          weight: costBreakdown.totalWeight, // Send total weight to backend
          totalCost: costBreakdown.totalCost
        }
      );
      
      setPickupToken(res.data.pickupToken);
      setMessage(`Order created successfully! 🎉 Total Cost: ₹${costBreakdown.totalCost}`);
      
      // Clear form after success
      setForm({
        customerName: "",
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
      
      // Notify parent component
      if (onAdded) onAdded();
      
      // Auto-clear success message after 5 seconds
      setTimeout(() => {
        setMessage("");
        setPickupToken(null);
      }, 5000);
      
    } catch (err) {
      console.log("Full error:", err);
      setMessage(err.response?.data?.message || "Error creating order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Phone validation function
  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  };

  // Format phone number as user types
  const handlePhoneChange = (e) => {
    const formattedPhone = e.target.value.replace(/\D/g, '').slice(0, 10);
    setForm({ ...form, phone: formattedPhone });
  };

  // Theme reverted: use light-mode defaults
  const isDark = false;

  return (
    <div className={`p-6 border rounded-xl w-[400px] shadow-lg ${isDark ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-gray-200'}`}>
      <div className="text-center mb-6">
  <h2 className="text-2xl font-bold text-gray-800 mb-2">Add New Laundry Order</h2>
        <p className="text-gray-600 text-sm">Fill in the details below to create a new order</p>
      </div>
      
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {/* Customer Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Customer Name *
          </label>
          <input
            type="text"
            placeholder="Enter customer name"
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number *
          </label>
          <input
            type="text"
            placeholder="Enter 10-digit phone number"
            value={form.phone}
            onChange={handlePhoneChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            maxLength={10}
          />
        </div>

        {/* Service Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Service Type *
          </label>
          <select
            value={form.serviceType}
            onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="Wash & Fold">Wash & Fold (₹35/kg for clothes)</option>
            <option value="Wash, Fold & Iron">Wash, Fold & Iron (₹55/kg for clothes)</option>
          </select>
        </div>

        {/* Weight Inputs */}
        <div className="grid grid-cols-1 gap-4">
          {/* Clothes Weight */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <label className="block text-sm font-medium text-blue-700 mb-2">
              Clothes Weight (kg)
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              placeholder="Enter weight in kg"
              value={form.clothesWeight}
              onChange={(e) => setForm({ ...form, clothesWeight: e.target.value })}
              className="w-full p-2 border border-blue-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="text-xs text-blue-600 mt-1">
              Rate: {form.serviceType === "Wash, Fold & Iron" ? "₹55/kg" : "₹35/kg"}
            </div>
          </div>

          {/* Blanket/Bedsheet Weight */}
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <label className="block text-sm font-medium text-green-700 mb-2">
              Blanket/Bedsheet Weight (kg)
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              placeholder="Enter weight in kg"
              value={form.blanketWeight}
              onChange={(e) => setForm({ ...form, blanketWeight: e.target.value })}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <div className="text-xs text-green-600 mt-1">
              Rate: ₹80/kg
            </div>
          </div>

          {/* Shoes Count */}
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <label className="block text-sm font-medium text-purple-700 mb-2">
              Sport Shoes (Number of pairs)
            </label>
            <input
              type="number"
              min="0"
              step="1"
              placeholder="Enter number of pairs"
              value={form.shoesCount}
              onChange={(e) => setForm({ ...form, shoesCount: e.target.value })}
              className="w-full p-2 border border-purple-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <div className="text-xs text-purple-600 mt-1">
              Rate: ₹100 per pair
            </div>
          </div>
        </div>

        {/* Cost Breakdown - Receipt Style */}
        {(costBreakdown.totalCost > 0) && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 text-lg mb-3 text-center">Cost Breakdown</h3>
            
            <div className="space-y-2 text-sm">
              {/* Clothes Cost */}
              {costBreakdown.clothesCost > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Clothes ({form.clothesWeight} kg)</span>
                  <div className="text-right">
                    <span className="text-gray-800 font-medium">₹{costBreakdown.clothesCost}</span>
                    <div className="text-xs text-gray-500">
                      {form.clothesWeight} kg × {form.serviceType === "Wash, Fold & Iron" ? "₹55" : "₹35"}
                    </div>
                  </div>
                </div>
              )}

              {/* Blanket Cost */}
              {costBreakdown.blanketCost > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Blanket/Bedsheet ({form.blanketWeight} kg)</span>
                  <div className="text-right">
                    <span className="text-gray-800 font-medium">₹{costBreakdown.blanketCost}</span>
                    <div className="text-xs text-gray-500">
                      {form.blanketWeight} kg × ₹80
                    </div>
                  </div>
                </div>
              )}

              {/* Shoes Cost */}
              {costBreakdown.shoesCost > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Sport Shoes ({form.shoesCount} pairs)</span>
                  <div className="text-right">
                    <span className="text-gray-800 font-medium">₹{costBreakdown.shoesCost}</span>
                    <div className="text-xs text-gray-500">
                      {form.shoesCount} × ₹100
                    </div>
                  </div>
                </div>
              )}

              {/* Separator */}
              <div className="border-t border-gray-300 my-2"></div>

              {/* Total Weight */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Weight</span>
                <span className="text-gray-800 font-medium">{costBreakdown.totalWeight} kg</span>
              </div>

              {/* Total Cost */}
              <div className="flex justify-between items-center pt-2 border-t border-gray-300">
                <span className="text-gray-800 font-bold">Total Amount</span>
                <span className="text-xl font-bold text-blue-600">₹{costBreakdown.totalCost}</span>
              </div>
            </div>
          </div>
        )}

        {/* Payment Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Payment Status
          </label>
          <select
            value={form.paymentStatus}
            onChange={(e) => setForm({ ...form, paymentStatus: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || costBreakdown.totalCost === 0}
          className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-all ${
            loading || costBreakdown.totalCost === 0
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating Order...
            </span>
          ) : (
            `Add Order - ₹${costBreakdown.totalCost}`
          )}
        </button>
      </form>
      
      {/* Message Display */}
        {message && (
          <div className={`mt-4 p-4 rounded-lg border ${
            message.includes("successfully")
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}>
            <div className="flex items-center">
              <span className="font-medium">{message}</span>
            </div>
          </div>
        )}
      
      {/* Pickup Token Display */}
      {pickupToken && (
        <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <h3 className="font-bold text-blue-800 text-lg">Order Created Successfully!</h3>
            </div>
            <div className="bg-white p-3 rounded border-2 border-dashed border-blue-300 mb-2">
              <p className="text-sm text-blue-600 mb-1">Pickup Token</p>
              <p className="text-3xl font-bold text-blue-700 tracking-wider">{pickupToken}</p>
            </div>
            <div className="text-sm text-gray-600 mb-2">
              <p>Total Weight: <strong>{costBreakdown.totalWeight} kg</strong></p>
              <p>Total Amount: <strong>₹{costBreakdown.totalCost}</strong></p>
            </div>
            <p className="text-xs text-blue-600">
              Please provide this token to the customer for pickup
            </p>
          </div>
        </div>
      )}
    </div>
  );
}