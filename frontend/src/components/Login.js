import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);

      // Use AuthContext to handle login
      login({
        email: res.data.email,
        type: res.data.role
      }, res.data.token);
      
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("userEmail", res.data.email);
      setMessage("Login successful!");

      // ✅ Redirect based on role
      if (res.data.role === "laundry_person") {
        navigate("/laundry-portal");
      } else if (res.data.role === "customer") {
        navigate("/customer-dashboard");
      } else {
        navigate("/"); // fallback
      }

    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.message || "Login failed. Try again.");
      } else {
        setMessage("Error connecting to server. Please check backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" id="Login">
  <div className={`p-8 rounded-lg shadow-xl w-[350px] text-center bg-white`}>
        <h2 className="text-2xl font-bold text-pink-900 mb-4">Login</h2>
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
            type="password"
            placeholder="Password"
            className="p-2 w-full border rounded"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button
            className="bg-pink-700 text-white px-4 py-2 rounded w-full hover:bg-pink-800 transition"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* ✅ Link to Signup Page */}
        <p className="mt-4 text-sm text-gray-700">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-pink-700 font-semibold hover:underline">
            Sign up
          </Link>
        </p>

        {message && (
          <p
            className={`mt-3 text-sm ${
              message.toLowerCase().includes("success") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
