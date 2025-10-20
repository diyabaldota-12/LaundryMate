import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import TeamSection from "./components/TeamSection";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";
// ThemeToggle removed during revert
import Signup from "./components/Signup";
import Login from "./components/Login";
import CreateOrder from "./components/CreateOrder";
import VerifyToken from "./components/VerifyToken";
import LaundryPortal from "./components/LaundryPortal";
// import CustomerDashboard from "./components/CustomerDashboard";
import ErrorBoundary from "./components/ErrorBoundary";

const ProtectedRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;
  if (allowedRole && role !== allowedRole) return <Navigate to="/" replace />;

  return children;
};

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          {/* ✅ Home Page */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Hero />
                <Services />
                <TeamSection />
                <Feedback />
                <Footer />
              </>
            }
          />

          {/* ✅ Auth Pages */}
          <Route path="/signup" element={<><Navbar /><Signup /></>} />
          <Route path="/login" element={<><Navbar /><Login /></>} />

          {/* ✅ Laundry Portal (protected) */}
          <Route
            path="/laundry-portal"
            element={
              <ProtectedRoute allowedRole="laundry_person">
                <LaundryPortal />
              </ProtectedRoute>
            }
          />

          {/* ✅ Utility Pages */}
          <Route path="/create-order" element={<><Navbar /><CreateOrder /></>} />
          <Route path="/verify-token" element={<><Navbar /><VerifyToken /></>} />

          {/* ✅ Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}
