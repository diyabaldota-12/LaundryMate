import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function LaundryDetails() {
  const { id } = useParams();
  const [laundry, setLaundry] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/customer/laundries/${id}`)
      .then((res) => setLaundry(res.data))
      .catch((err) => console.error("Error fetching laundry:", err));
  }, [id]);

  if (!laundry) {
    return <p className="text-center mt-20 text-gray-500">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-[#e4b0a6] font-medium hover:underline"
      >
        ← Back
      </button>

      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl mx-auto">
        <img
          src={laundry.imageUrl}
          alt={laundry.shopName}
          className="w-full h-64 object-cover rounded-xl mb-6"
        />
        <h1 className="text-3xl font-bold text-[#e4b0a6] mb-2">
          {laundry.shopName}
        </h1>
        <p className="text-gray-700 text-lg mb-2">
          <strong>Owner:</strong> {laundry.name}
        </p>
        <p className="text-gray-700 text-lg mb-2">
          <strong>Phone:</strong> {laundry.phone}
        </p>
        <p className="text-gray-700 text-lg mb-2">
          <strong>Email:</strong> {laundry.email}
        </p>
        <p className="text-gray-700 text-lg mb-2">
          <strong>Address:</strong> {laundry.address}
        </p>
        <p className="text-gray-700 text-lg mb-2">
          <strong>Opening Hours:</strong> {laundry.openingHours}
        </p>
        <p className="text-gray-700 text-lg">
          <strong>Description:</strong> {laundry.description}
        </p>
      </div>
    </div>
  );
}
