import { useEffect, useState } from "react";
import "./Facilities.css";

const facilities = [
  { icon: "📶", title: "High Speed WiFi", description: "Unlimited internet for work, study, and entertainment." },
  { icon: "🍽️", title: "Food Service", description: "Healthy and hygienic meals served daily." },
  { icon: "🧹", title: "Daily Housekeeping", description: "Regular cleaning and maintenance for comfort." },
  { icon: "🚗", title: "Parking", description: "Secure parking spaces for residents and guests." },
  { icon: "🔒", title: "24/7 Security", description: "CCTV surveillance and controlled access." },
  { icon: "⚡", title: "Power Backup", description: "Continuous electricity with backup support." },
  { icon: "🚿", title: "Modern Amenities", description: "Hot water, RO water, and premium fittings." },
  { icon: "🤝", title: "Friendly Community", description: "Meet like-minded people and build connections." },
  { icon: "🧺", title: "Laundry Service", description: "Convenient wash-and-fold laundry at your doorstep." },
  { icon: "🏋️", title: "Fitness Area", description: "Stay active with our fully-equipped gym." },
  { icon: "📚", title: "Study Room", description: "Quiet, focused spaces designed for productivity." },
  { icon: "☕", title: "Common Lounge", description: "Relax, unwind, and socialize in style." },
];

export default function Facilities() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="facilities-section relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-20 md:py-28 px-4 sm:px-6 lg:px-8"
    >
      {/* Thin gradient divider on top */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300 to-transparent"
      />

      {/* Decorative blurred blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-purple-300/30 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <header
          className={`relative text-center mb-14 md:mb-20 transition-all duration-700 ease-out ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          {/* Soft glow behind heading */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-40 w-full max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-200/40 blur-3xl"
          />

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-indigo-600">
            What we offer
          </p>
          <h2
            id="facilities-heading"
            className="mt-3 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900"
          >
            Premium{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Facilities
            </span>
          </h2>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-slate-600">
            Everything you need for a comfortable, convenient stay. Our spaces
            are designed around the daily routines of students and working
            professionals, so you can focus on what matters.
          </p>
        </header>

        {/* Grid */}
        <ul
          role="list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {facilities.map((item, index) => (
            <li
              key={item.title}
              className="animate-fade-up group relative flex flex-col bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-300 hover:backdrop-blur-md focus-within:border-indigo-300"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div
                aria-hidden="true"
                className="facility-icon w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-2xl mb-5 transition-all duration-300 group-hover:scale-110 group-hover:from-indigo-200 group-hover:to-purple-200 group-hover:rotate-3"
              >
                <span className="facility-emoji inline-block">{item.icon}</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 break-words">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
