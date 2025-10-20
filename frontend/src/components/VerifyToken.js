import React, { useState } from "react";
import axios from "axios";

export default function VerifyToken() {
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/orders/verify-token", { token });
      setMessage(res.data.message);
    } catch (error) {
      setMessage(error.response?.data?.message || "Verification failed.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h2 className="text-2xl font-bold mb-4">Verify Pickup Token</h2>
      <form onSubmit={handleVerify} className="flex flex-col gap-4 w-[350px]">
        <input
          type="number"
          placeholder="Enter pickup token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="p-2 border rounded"
          required
        />
        <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Verify Token
        </button>
      </form>
      {message && <p className="mt-3">{message}</p>}
    </div>
  );
}
