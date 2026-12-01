//import React from 'react';
import workEatEeshan from "../assets/workEatEeshan.png";

// 1. UNCOMMENT THESE ONCE YOU GENERATE/SAVE YOUR IMAGES in the assets folder:
 import exteriorImg from "../assets/building.png";
 import bedroomImg from "../assets/bed.png";
 import workspaceImg from "../assets/workingspace.png";
 import diningImg from "../assets/dining.png";
 import loungeImg from "../assets/Lounge.png";
 import gymImg from "../assets/gym.png";

// 2. REMOVED { workEatEeshan } from the parameters to fix the error
export default function About() { 

  // Gallery data array
  const galleryImages = [
    // Replace the `null` with your imported image variables (e.g., exteriorImg)
    { src: exteriorImg, label: "Premium Exterior", colSpan: "md:col-span-2 lg:col-span-1" },
    { src: bedroomImg, label: "Cozy Bedrooms", colSpan: "" },
    { src: workspaceImg, label: "Work & Study", colSpan: "" },
    { src: diningImg, label: "Dining Together", colSpan: "" },
    { src: loungeImg, label: "Relax & Unwind", colSpan: "" },
    { src: gymImg, label: "Fitness Area", colSpan: "md:col-span-2 lg:col-span-1" },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 sm:py-32" id="about">
      
      {/* 1. Magical Background Glowing Orbs */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* 2. Premium Image Showcase */}
          <div className="relative group opacity-0 animate-[fadeUp_0.8s_ease-out_forwards]">
            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-white/10 p-2">
              <img
                src={workEatEeshan}
                alt="Eeshan Co-Living Space"
                className="w-full h-[400px] lg:h-[600px] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
              />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
                <p className="text-white font-medium flex items-center gap-3">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                  </span>
                  Premium Co-Living Experience
                </p>
              </div>
            </div>
          </div>

          {/* 3. Text Content */}
          <div className="opacity-0 animate-[fadeUp_0.8s_ease-out_0.2s_forwards]">
            <h2 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-4">
              About Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Welcome to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Eeshan Co-Living Space
              </span>
            </h3>

            <div className="space-y-6 text-lg text-slate-400 font-light leading-relaxed">
              <p>
                Your home away from home. We provide safe, modern, and affordable 
                accommodation designed for students, working professionals, and young 
                individuals who seek comfort, convenience, and community living.
              </p>
              <p>
                Our fully furnished rooms come with high-speed Wi-Fi, housekeeping 
                services, laundry facilities, 24/7 security, power backup, and 
                spacious common areas. 
              </p>
              <p>
                We create a vibrant environment where residents can focus on their 
                careers, studies, and personal growth while enjoying a comfortable lifestyle.
              </p>
            </div>
          </div>
        </div>

        {/* 4. Premium Stats Section */}
        <div className="mt-20 lg:mt-32 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 opacity-0 animate-[fadeUp_0.8s_ease-out_0.4s_forwards]">
          
          <div className="group relative bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(79,70,229,0.2)]">
            <div className="flex justify-center mb-4 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">50+</h3>
            <p className="text-sm text-slate-400 uppercase tracking-wider font-medium">Rooms</p>
          </div>

          <div className="group relative bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]">
            <div className="flex justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">100+</h3>
            <p className="text-sm text-slate-400 uppercase tracking-wider font-medium">Happy Residents</p>
          </div>

          <div className="group relative bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]">
            <div className="flex justify-center mb-4 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">24/7</h3>
            <p className="text-sm text-slate-400 uppercase tracking-wider font-medium">Security</p>
          </div>

          <div className="group relative bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <div className="flex justify-center mb-4 text-blue-400 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"></path></svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">Fast</h3>
            <p className="text-sm text-slate-400 uppercase tracking-wider font-medium">Wi-Fi</p>
          </div>
        </div>

        {/* 5. NEW: Premium Image Gallery (Fill these boxes with your AI generated images) */}
        <div className="mt-24 lg:mt-32 opacity-0 animate-[fadeUp_0.8s_ease-out_0.6s_forwards]">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Life at <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Eeshan</span>
            </h3>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Take a glimpse into our premium spaces designed for your comfort, productivity, and well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
            {galleryImages.map((img, index) => (
              <div 
                key={index} 
                className={`group relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900 ${img.colSpan}`}
              >
                <img 
                  /* If src is null, it shows a placeholder so you can see the layout */
                  src={img.src || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop'} 
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-indigo-500/50 rounded-3xl transition-colors duration-300 pointer-events-none" />

                <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium text-lg drop-shadow-lg">{img.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Global Keyframes */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </section>
  );
}