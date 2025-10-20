import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // ✅ to detect current route

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        scrollToSection(sectionId);
      }, 300);
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleSignupClick = () => {
    navigate("/signup");
    setMenuOpen(false);
  };

  const handleHomeClick = () => {
    navigate("/");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isSignupPage = location.pathname === "/signup";

  return (
    <nav className="p-4 bg-gradient-to-r from-[#d9a299] to-[#dcc5b2] text-gray-800 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      {/* Left Logo */}
      <h1
        className="font-bold text-2xl text-gray-800 drop-shadow-md cursor-pointer"
        onClick={handleHomeClick}
      >
        LaundryMate
      </h1>

    

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2 text-gray-800 hover:bg-[#f0e4d3] rounded-lg transition-colors"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? (
         <span className="text-xl font-bold">Close</span>
        ) : (
         <span className="text-xl">Menu</span>
        )}
      </button>

      {/* Menu Links */}
      <ul
        className={`md:flex gap-8 font-medium text-lg ${
          menuOpen
            ? "flex flex-col absolute top-full left-0 w-full bg-[#f0e4d3] p-6 shadow-xl space-y-4"
            : "hidden md:flex"
        }`}
      >
        {/* Always show Home */}
        <li>
          <button
            onClick={handleHomeClick}
            className="no-underline hover:text-[#d9a299] transition-colors duration-300 font-semibold hover:scale-105 transform"
          >
            Home
          </button>
        </li>

        {/* Show only Home + Signup on signup page */}
        {!isSignupPage && (
          <>
            <li>
              <button
                onClick={(e) => handleLinkClick(e, "services")}
                className="no-underline hover:text-[#d9a299] transition-colors duration-300 font-semibold hover:scale-105 transform"
              >
                Services
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleLinkClick(e, "how-it-works")}
                className="no-underline hover:text-[#d9a299] transition-colors duration-300 font-semibold hover:scale-105 transform"
              >
                How It Works
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleLinkClick(e, "team")}
                className="no-underline hover:text-[#d9a299] transition-colors duration-300 font-semibold hover:scale-105 transform"
              >
                Team
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleLinkClick(e, "feedback")}
                className="no-underline hover:text-[#d9a299] transition-colors duration-300 font-semibold hover:scale-105 transform"
              >
                Feedback
              </button>
            </li>
          </>
        )}

        {/* Always show Signup/Login */}
        <li>
          <button
            onClick={handleSignupClick}
            className="no-underline hover:text-[#d9a299] transition-colors duration-300 font-semibold hover:scale-105 transform"
          >
            Login/Signup
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
