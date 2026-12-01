//import React from 'react';
import { Link } from 'react-router-dom'; // 🔥 Import Link for redirects
import WhatsAppFloat from "../SocialMedia/WhatsAppFloat";

export default function Hero1({ eeshan }) {
  return (
    <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      
      {/* 1. Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[slowZoom_20s_ease-in-out_infinite_alternate]"
        style={{ backgroundImage: `url(${eeshan})` }}
      />

      {/* 2. Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-slate-900/90" />

      {/* 3. Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-indigo-500/30 rounded-full blur-[100px] md:blur-[120px] animate-pulse pointer-events-none" />
      <div
        className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-purple-500/20 rounded-full blur-[100px] md:blur-[120px] animate-pulse pointer-events-none"
        style={{ animationDelay: "2s" }}
      />

      {/* 🔥 4. THE LOGIN & SIGNUP BUTTONS (Exactly where you drew the red boxes) 🔥 */}
      {/* 'absolute top-28 right-8' places them below the navbar on the right side */}
      <div className="absolute top-10 right-6 md:right-16 z-50 flex items-center gap-4">
        <Link
          to="/login"
          className="px-6 py-2.5 text-sm font-bold text-white bg-white/10 border border-white/30 rounded-full backdrop-blur-md hover:bg-white/20 transition-all duration-300"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-6 py-2.5 text-sm font-bold text-white bg-indigo-600 rounded-full hover:bg-indigo-500 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(79,70,229,0.4)]"
        >
          Sign Up
        </Link>
      </div>

      {/* 5. Hero Content Container */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mt-16">
        
        {/* Animated Badge */}
        <div className="opacity-0 animate-[fadeUp_0.8s_ease-out_forwards] inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 text-sm text-indigo-200 font-medium tracking-wide">
          <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-ping absolute"></span>
          <span className="flex h-2 w-2 rounded-full bg-indigo-400 relative"></span>
          Now Accepting Bookings
        </div>

        {/* Main Heading */}
        <h1 className="opacity-0 animate-[fadeUp_0.8s_ease-out_0.2s_forwards] text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-2xl">
          Welcome to <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">
            Eeshan
          </span>{" "}
          Co-Living
        </h1>

        {/* Subheading */}
        <p className="opacity-0 animate-[fadeUp_0.8s_ease-out_0.4s_forwards] mt-6 text-lg md:text-2xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
          Comfortable Living, Affordable Pricing & Premium Amenities.
          <br className="hidden md:block" /> Experience a space designed for you.
        </p>

        {/* Premium CTA Button */}
        <div className="opacity-0 animate-[fadeUp_0.8s_ease-out_0.6s_forwards] mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-indigo-600 rounded-full overflow-hidden hover:scale-105 hover:shadow-[0_0_40px_rgba(79,70,229,0.6)]">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <span className="relative flex items-center gap-2">
              Explore Rooms
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </span>
          </button>

          <a
            href="https://wa.me/919653173125?text=Hi!%20I%20am%20interested%20in%20Eeshan%20Co-Living%20Space."
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-white/10 border border-white/20 backdrop-blur-md rounded-full hover:bg-white/20 hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </div>

      <WhatsAppFloat 
        phoneNumber="+919876543210" 
        message="Hi, I need enquiry about the services you provide" 
      />

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slowZoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </section>
  );
}