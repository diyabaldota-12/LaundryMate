import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

export default function LaundryDetails() {
  const { id } = useParams();
  const [laundry, setLaundry] = useState(null);
  const [orders, setOrders] = useState([]);
  const [timingUpdate, setTimingUpdate] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSave = async () => {
    try {
      console.log('Starting profile update...', { formData });
      let imageUrl = formData.imageUrl;

      if (imageFile) {
        console.log('Uploading new image file...');
        const imageFormData = new FormData();
        imageFormData.append('image', imageFile);
        
        const uploadResponse = await axios.post(
          'http://localhost:5000/api/images/upload',
          imageFormData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        
        console.log('Image upload response:', uploadResponse.data);
        imageUrl = uploadResponse.data.imageUrl;
      }

      const updatedData = {
        ...formData,
        imageUrl
      };
      
      console.log('Sending update request with data:', updatedData);

      const response = await axios.put(
        `http://localhost:5000/api/profile/laundry/${formData.email}`,
        updatedData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      console.log('Update response:', response.data);

      // Update the local state with the response data
      setLaundry(response.data.profile);
      setFormData(response.data.profile);
      setIsEditMode(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Error updating profile. Please try again.');
    }
  };

  const fetchTimingUpdate = async (laundryId) => {
    try {
      console.log("Fetching timing update for laundry:", laundryId);
      const response = await axios.get(`http://localhost:5000/api/laundry/timing/${laundryId}`);
      console.log("Timing update response:", response.data);
      setTimingUpdate(response.data);
    } catch (err) {
      console.error("Error fetching timing update:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    // Fetch laundry details first
    axios
      .get(`http://localhost:5000/api/customer/laundries/${id}`)
      .then((res) => {
        console.log("Laundry details:", res.data);
        setLaundry(res.data);
        setFormData(res.data);
        // After getting laundry details, fetch timing update using laundry's ID
        fetchTimingUpdate(res.data._id);
      })
      .catch((err) => console.error("Error fetching laundry:", err));

    // Fetch customer's orders for this laundry
    const customerEmail = localStorage.getItem("userEmail");
    if (customerEmail) {
      axios
        .get(`http://localhost:5000/api/orders/customer/${customerEmail}/laundry/${id}`)
        .then((res) => {
          console.log("Customer orders:", res.data);
          setOrders(res.data);
        })
        .catch((err) => console.error("Error fetching orders:", err));
    }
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

      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Laundry Details Section */}
          <div>
            {user?.email === laundry.email && (
              <button
                onClick={() => setIsEditMode(!isEditMode)}
                className="mb-4 px-4 py-2 bg-[#e4b0a6] text-white rounded-lg hover:bg-[#d69a8f]"
              >
                {isEditMode ? "Cancel Edit" : "Edit Profile"}
              </button>
            )}
            
            {isEditMode ? (
              <div className="mb-6">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="mb-4"
                />
                <img
                  src={imageFile ? URL.createObjectURL(imageFile) : formData.imageUrl || 'https://via.placeholder.com/800x400?text=Laundry+Shop'}
                  alt={formData.shopName}
                  className="w-full h-64 object-cover rounded-xl"
                />
              </div>
            ) : (
              <img
                src={laundry.imageUrl || 'https://via.placeholder.com/800x400?text=Laundry+Shop'}
                alt={laundry.shopName}
                className="w-full h-64 object-cover rounded-xl mb-6"
                onError={(e) => {
                  console.log('Image failed to load:', laundry.imageUrl);
                  e.target.src = 'https://via.placeholder.com/800x400?text=Laundry+Shop';
                }}
              />
            )}
            
            {isEditMode ? (
              <input
                type="text"
                value={formData.shopName}
                onChange={(e) => setFormData({ ...formData, shopName: e.target.value })}
                className="text-3xl font-bold text-[#e4b0a6] mb-4 w-full border-b-2 border-[#e4b0a6] focus:outline-none"
              />
            ) : (
              <h1 className="text-3xl font-bold text-[#e4b0a6] mb-4">
                {laundry.shopName}
              </h1>
            )}
            
            {/* Current Status Badge */}
            <div className={`mb-4 p-3 rounded-lg ${
              !timingUpdate ? 'bg-green-100 text-green-800' :
              timingUpdate.status === 'open' ? 'bg-green-100 text-green-800' :
              timingUpdate.status === 'closed' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              <p className="font-semibold">
                {timingUpdate ? timingUpdate.status.toUpperCase() : 'OPEN'}
              </p>
              {timingUpdate?.message && (
                <p className="text-sm mt-1">{timingUpdate.message}</p>
              )}
              {timingUpdate?.expectedOpenTime && (
                <p className="text-sm mt-1">
                  Expected to open: {new Date(timingUpdate.expectedOpenTime).toLocaleString()}
                </p>
              )}
              {timingUpdate?.updatedOpeningHours && (
                <p className="text-sm mt-1">
                  Updated Hours: {timingUpdate.updatedOpeningHours}
                </p>
              )}
            </div>

            <div className="space-y-3">
              {isEditMode ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Owner Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#e4b0a6] focus:ring-[#e4b0a6]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#e4b0a6] focus:ring-[#e4b0a6]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      disabled
                      className="mt-1 block w-full rounded-md border-gray-300 bg-gray-100 shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      rows="3"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#e4b0a6] focus:ring-[#e4b0a6]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Opening Hours</label>
                    <input
                      type="text"
                      value={formData.openingHours}
                      onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#e4b0a6] focus:ring-[#e4b0a6]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows="4"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#e4b0a6] focus:ring-[#e4b0a6]"
                    />
                  </div>
                  <div className="flex gap-4 mt-6">
                    <button
                      onClick={handleSave}
                      className="bg-[#e4b0a6] text-white px-6 py-2 rounded-lg hover:bg-[#d69a8f]"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => {
                        setIsEditMode(false);
                        setFormData(laundry);
                      }}
                      className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-gray-700 text-lg">
                    <strong>Owner:</strong> {laundry.name}
                  </p>
                  <p className="text-gray-700 text-lg">
                    <strong>Phone:</strong> {laundry.phone}
                  </p>
                  <p className="text-gray-700 text-lg">
                    <strong>Email:</strong> {laundry.email}
                  </p>
                  <p className="text-gray-700 text-lg">
                    <strong>Address:</strong> {laundry.address}
                  </p>
                  <p className="text-gray-700 text-lg">
                    <strong>Opening Hours:</strong> {
                      timingUpdate?.updatedOpeningHours || laundry.openingHours
                    }
                  </p>
                  <p className="text-gray-700 text-lg">
                    <strong>Description:</strong> {laundry.description}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Orders Section */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Orders</h2>
            {orders.length === 0 ? (
              <p className="text-gray-500">No orders yet with this laundry.</p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order._id} className="bg-gray-50 rounded-lg p-4 shadow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium text-gray-500">
                        Order #{order.pickupToken}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.laundryStatus === "Done" 
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}>
                        {order.laundryStatus}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <p><strong>Items:</strong> {order.items.join(", ")}</p>
                      <p><strong>Service:</strong> {order.serviceType}</p>
                      <p><strong>Weight:</strong> {order.weight}kg</p>
                      <p><strong>Cost:</strong> ₹{order.totalCost}</p>
                      <p><strong>Created:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
