import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "customer",
    name: "",
    shopName: "",
    phone: "",
    address: "",
    openingHours: "",
    description: "",
    imageUrl: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", form);
      setMessage(res.data.message || "Signup successful!");
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.message || "Signup failed. Try again.");
      } else {
        setMessage("Error connecting to server. Please check backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100" id="Signup">
      <div className="p-8 rounded-lg shadow-xl w-[400px] text-center bg-white">
        <h2 className="text-2xl font-bold text-pink-900 mb-4">Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="p-2 w-full border rounded"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Name"
            className="p-2 w-full border rounded"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 w-full border rounded"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <select
            className="p-2 w-full border rounded bg-pink-100"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="customer">Customer</option>
            <option value="laundry_person">Laundry Person</option>
          </select>

          {/* Additional fields for Laundry Person */}
          {form.role === "laundry_person" && (
            <>
              <input
                type="text"
                placeholder="Shop Name"
                className="p-2 w-full border rounded"
                value={form.shopName}
                onChange={(e) => setForm({ ...form, shopName: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Phone"
                className="p-2 w-full border rounded"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Address"
                className="p-2 w-full border rounded"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Opening Hours"
                className="p-2 w-full border rounded"
                value={form.openingHours}
                onChange={(e) => setForm({ ...form, openingHours: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Description"
                className="p-2 w-full border rounded"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                className="p-2 w-full border rounded"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                required
              />
            </>
          )}

          <button
            className="bg-pink-700 text-white px-4 py-2 rounded w-full hover:bg-pink-800 transition"
            disabled={loading}
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-700 font-semibold hover:underline">
            Login
          </Link>
        </p>

        {message && (
          <p
            className={`mt-3 text-sm ${
              message.toLowerCase().includes("successful") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
