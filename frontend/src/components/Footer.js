// components/Footer.js
import React from 'react';

const Footer = () => {
  const isDark = false;
  const handleSocialClick = (platform) => {
    // You can add functionality here when you have actual links
    console.log(`Clicked on ${platform}`);
    // For now, this just logs to console
    // Later you can replace with actual navigation
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={`${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-800 text-white'} py-8 mt-12`}>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div className="md:col-span-1">
          <h3 className="text-2xl font-bold mb-4 text-blue-400">LaundryMate</h3>
          <p className={`${isDark ? 'text-gray-300' : 'text-gray-300'}`}>
            Making laundry better and cleaner for PICT students.
          </p>
        </div>
        
        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <button 
                onClick={() => scrollToSection('Hero')}
                className={`${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-300 hover:text-white'} transition-colors cursor-pointer`}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('Services')}
                className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                Services
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('TeamSection')}
                className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                Our Team
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('Feedback')}
                className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                Feedback
              </button>
            </li>
          </ul>
        </div>
        
        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
          <div className={`${isDark ? 'text-gray-300' : 'text-gray-300'} space-y-2`}>
            <p>PICT Campus, Pune</p>
            <p>Email: support@laundrymate.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
        
        {/* Social Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4">
              <button
                onClick={() => handleSocialClick('Instagram')}
                className={`${isDark ? 'bg-gray-700' : 'bg-gray-700'} p-2 rounded-full hover:bg-blue-500 transition-colors`}
                aria-label="Instagram"
              >
                <span className="text-lg font-bold">Instagram</span>
              </button>
              <button
                onClick={() => handleSocialClick('Facebook')}
                className="bg-gray-700 p-2 rounded-full hover:bg-blue-500 transition-colors"
                aria-label="Facebook"
              >
                <span className="text-lg font-bold">Facebook</span>
              </button>
              <a 
                href="mailto:support@laundrymate.com" 
                className="bg-gray-700 p-2 rounded-full hover:bg-blue-500 transition-colors"
                aria-label="Email"
              >
                <span className="text-lg font-bold">Email</span>
              </a>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className={`border-t mt-8 pt-4 text-center ${isDark ? 'border-gray-700 text-gray-400' : 'border-gray-700 text-gray-400'}`}>
        <p>&copy; {new Date().getFullYear()} LaundryMate. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;