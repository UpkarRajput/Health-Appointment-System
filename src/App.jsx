import React from "react";
import { Link } from "react-router-dom";
import bookingImage from "./Image/booking.png"; // ✅ Correct path

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-6xl w-full grid md:grid-cols-2 gap-10 p-8 md:p-14 items-center">
        
        {/* Text Section */}
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 leading-tight">
            Appointment <span className="text-blue-500">Booking System</span>
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Simplify your scheduling process with our intuitive booking platform. 
            Manage appointments, avoid conflicts, and provide a seamless experience 
            for your clients — all in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/login"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 shadow transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 shadow transition"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Image Section */}
        <div className="hidden md:block">
          <img
            src={bookingImage}
            alt="Appointment Booking System"
            className="w-full h-auto rounded-xl shadow-lg"
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 text-sm text-gray-500 text-center w-full">
        © {new Date().getFullYear()} Appointment Booking System. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
