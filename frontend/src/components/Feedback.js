// components/Feedback.js
import React, { useState } from 'react';

const Feedback = () => {
  const isDark = false;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Feedback submitted:', formData);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        rating: 5,
        message: ''
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className={`max-w-2xl mx-auto p-8 rounded-2xl text-center shadow-lg ${isDark ? 'bg-gray-800 text-gray-100 border border-gray-700' : 'bg-gradient-to-r from-[#dcc5b2] to-[#d9a299] border-2 border-[#d9a299] text-[#5c2e2e]'}`}>
        <div className="text-3xl mb-4 font-bold">Thank You!</div>
        <h3 className="text-2xl font-bold mb-3">Thank You!</h3>
        <p className="text-lg">Your feedback has been submitted successfully.</p>
      </div>
    );
  }

  return (
    <section className={`py-16 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-br from-[#faf7f3] to-[#f0e4d3]'}`} id="feedback">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-[#b57261] mb-4 text-center drop-shadow-lg">
          We Value Your Feedback
        </h2>
        <p className={`text-center mb-10 text-lg ${isDark ? 'text-gray-300' : 'text-[#a05b50]'}`}>
          Help us improve our services by sharing your experience
        </p>
        
        <form onSubmit={handleSubmit} className={`${isDark ? 'bg-gray-800 border border-gray-700 text-gray-100' : 'bg-white border-2 border-[#f0e4d3]'} p-8 rounded-2xl shadow-xl`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="name" className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#8b5e4a]'}`}>
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors ${isDark ? 'bg-gray-700 border-gray-600 focus:border-blue-600 focus:ring-blue-600' : 'border-2 border-[#dcc5b2] focus:border-[#d9a299] focus:ring-2 focus:ring-[#d9a299]'}`}
                required
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#8b5e4a] mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-[#dcc5b2] rounded-lg focus:outline-none focus:border-[#d9a299] focus:ring-2 focus:ring-[#d9a299] transition-colors"
                required
                placeholder="Enter your email"
              />
            </div>
          </div>
          
          <div className="mb-8">
            <label className="block text-sm font-medium text-[#8b5e4a] mb-4 text-center">
              How would you rate our service?
            </label>
            <div className="flex justify-center space-x-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                  className={`text-4xl transition-transform hover:scale-125 ${
                    star <= formData.rating 
                      ? 'text-yellow-500 drop-shadow-lg' 
                      : 'text-[#dcc5b2]'
                  }`}
                >
                  ⭐
                </button>
              ))}
            </div>
            <div className="text-center mt-2 text-[#a05b50] font-medium">
              {formData.rating} {formData.rating === 1 ? 'star' : 'stars'}
            </div>
          </div>
          
          <div className="mb-8">
            <label htmlFor="message" className="block text-sm font-medium text-[#8b5e4a] mb-2">
              Your Feedback
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-[#dcc5b2] rounded-lg focus:outline-none focus:border-[#d9a299] focus:ring-2 focus:ring-[#d9a299] transition-colors resize-vertical"
              placeholder="Tell us about your experience with LaundryMate..."
              required
            ></textarea>
          </div>
          
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#d9a299] to-[#c37c6a] text-white py-4 px-6 rounded-lg hover:from-[#c37c6a] hover:to-[#a05b50] transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </section>
  );
};

export default Feedback;
