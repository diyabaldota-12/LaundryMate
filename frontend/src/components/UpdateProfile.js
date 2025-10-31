import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function UpdateProfile({ onClose, onUpdate }) {
  const [form, setForm] = useState({
    name: '',
    shopName: '',
    phone: '',
    address: '',
    openingHours: '',
    description: '',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const email = localStorage.getItem('userEmail');
    
    if (token && email) {
      // Fetch current profile data
      axios.get(
        `http://localhost:5000/api/customer/laundries`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )
        .then(res => {
          console.log('Fetched laundries:', res.data);
          const myProfile = res.data.find(laundry => laundry.email === email);
          if (myProfile) {
            console.log('Found my profile:', myProfile);
            setForm({
              _id: myProfile._id,
              name: myProfile.name || '',
              shopName: myProfile.shopName || '',
              phone: myProfile.phone || '',
              address: myProfile.address || '',
              openingHours: myProfile.openingHours || '',
              description: myProfile.description || '',
              imageUrl: myProfile.imageUrl || '',
              email: myProfile.email
            });
          }
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching profile:', err);
          setError('Failed to load profile data');
          setLoading(false);
        });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    try {
      console.log('Submitting form data:', form);
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Not logged in');
        return;
      }

      const response = await axios.put(
        `http://localhost:5000/api/profile/laundry/${form._id}`,
        form,
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      console.log('Profile updated:', response.data);
      setSuccess('Profile updated successfully!');
      if (onUpdate) onUpdate(response.data.profile);
      
      // Close modal after short delay
      setTimeout(() => {
        if (onClose) onClose();
      }, 1500);
    } catch (err) {
      console.error('Error updating profile:', err);
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Update Profile</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Owner Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Shop Name
          </label>
          <input
            type="text"
            value={form.shopName}
            onChange={(e) => setForm({ ...form, shopName: e.target.value })}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Address
          </label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Opening Hours
          </label>
          <input
            type="text"
            value={form.openingHours}
            onChange={(e) => setForm({ ...form, openingHours: e.target.value })}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full p-2 border rounded-lg"
            rows="3"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image URL
          </label>
          <input
            type="url"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="w-full p-2 border rounded-lg"
            placeholder="https://example.com/your-image.jpg"
          />
          {form.imageUrl && (
            <div className="mt-2">
              <p className="text-sm text-gray-600 mb-1">Preview:</p>
              <img
                src={form.imageUrl}
                alt="Preview"
                className="w-full max-h-48 object-cover rounded-lg"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x300?text=Preview+Not+Available';
                }}
              />
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 text-green-500 p-3 rounded-lg">
            {success}
          </div>
        )}

        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-white bg-[#e4b0a6] rounded-lg hover:bg-[#d89f95]"
          >
            Update Profile
          </button>
        </div>
      </form>
    </div>
  );
}