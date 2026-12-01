//import React from 'react';
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    // 'fixed top-0 w-full z-50' ensures it stays at the top of the screen above everything else
    <nav className="fixed top-0 w-full z-50 bg-slate-950/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand Name (Left Side) */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-extrabold text-white tracking-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Eeshan
              </span>{" "}
              Co-Living
            </Link>
          </div>

          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-extrabold text-white tracking-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400"></span>{" "}
              <li>
                <a href="#home">Home Page</a>
              </li>
            </Link>
          </div>

          {/* Buttons (Top Right) */}
          <div className="flex items-center gap-4">
            {/* Login Button */}
            <Link
              to="/login"
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors duration-300"
            >
              Login
            </Link>

            {/* Signup Button */}
            <Link
              to="/signup"
              className="inline-flex top-20 items-center justify-center px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 bg-indigo-600 rounded-full hover:bg-indigo-500 hover:scale-105 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
