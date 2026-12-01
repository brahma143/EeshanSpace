//import React from "react";
import {
  Coffee,
  Utensils,
  Moon,
  Users,
  //Clock, // 👈 Remove this line
  
  CalendarDays,
  Wallet,
  MessageCircle,
} from "lucide-react";
import Footer from "../Footers/Footer";

export default function FoodAndRules() {
  // Menu Data
  const menuData = [
    { day: "Monday", breakfast: "ildi, vada, sambar, chutley, coffee/Tea", lunch: "south indian veg meals", dinner: "south indian veg meals" },
    { day: "Tuesday", breakfast: "chapati, chutney, coffee/Tea", lunch: "south indian veg meals", dinner: "south indian veg meals" },
    { day: "Wednesday", breakfast: "madasla dosa, coffee/Tea", lunch: "south indian veg & Non-veg meals", dinner: "Chicken biriyani, veg biriyani" },
    { day: "Thursday", breakfast: "lemon rice, coffee/Tea", lunch: "south indian veg meals", dinner: "south indian veg meals" },
    { day: "Friday", breakfast: "puliogre, coffee/Tea", lunch: "south indian veg meals", dinner: "south indian veg meals" },
    { day: "Saturday", breakfast: "upma and kesaribath, coffee/Tea", lunch: "south indian veg meals", dinner: "south indian veg meals" },
    { day: "Sunday", breakfast: "bread & omlet, coffee/Tea", lunch: "south indian veg & Non-veg meals", dinner: "south indian veg & Non-veg meals" },
  ];

  // House Rules Data
  const houseRules = [
    { icon: Users, title: "Visiting hours", value: "10am – 8pm" },
    { icon: Moon, title: "Quiet hours", value: "10pm – 7am" },
    { icon: CalendarDays, title: "Notice to move out", value: "30 days" },
    { icon: Wallet, title: "Security deposit", value: "₹10,000" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
      
      {/* ================= FOOD SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 pt-12 pb-8">
        
        {/* Header */}
        <div className="mb-8">
          <p className="text-blue-600 font-bold text-sm tracking-wider uppercase mb-2">
            Food
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            This week's menu
          </h1>
          <p className="text-slate-500 text-lg">
            What is cooking at Premium Stay Pvt Ltd.
          </p>
        </div>

        {/* Meal Times Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Breakfast */}
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Coffee size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Breakfast</h3>
              <p className="text-slate-500 text-sm">7:30 – 9:30 am</p>
            </div>
          </div>

          {/* Lunch */}
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Utensils size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Lunch</h3>
              <p className="text-slate-500 text-sm">12:30 – 2:30 pm</p>
            </div>
          </div>

          {/* Dinner */}
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Moon size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Dinner</h3>
              <p className="text-slate-500 text-sm">7:30 – 9:30 pm</p>
            </div>
          </div>
        </div>

        {/* Menu Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-[#f0f9ff] border-b border-slate-200">
                <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider w-32">Day</th>
                <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Breakfast</th>
                <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Lunch</th>
                <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Dinner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {menuData.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 font-bold text-blue-600">{item.day}</td>
                  <td className="py-4 px-6 text-slate-700">{item.breakfast}</td>
                  <td className="py-4 px-6 text-slate-700">{item.lunch}</td>
                  <td className="py-4 px-6 text-slate-700">{item.dinner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ================= HOUSE RULES SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 pt-8 pb-12">
        
        {/* Header */}
        <div className="mb-8">
          <p className="text-blue-600 font-bold text-sm tracking-wider uppercase mb-2">
            Stay
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            House rules
          </h2>
          <p className="text-slate-500 text-lg">
            A few simple rules keep the PG comfortable for everyone.
          </p>
        </div>

        {/* Rules Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {houseRules.map((rule, index) => {
            const Icon = rule.icon;
            return (
              <div key={index} className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="p-3 bg-slate-50 rounded-full text-slate-600">
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium mb-0.5">{rule.title}</p>
                  <h3 className="font-bold text-slate-900 text-lg">{rule.value}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    <section>
        <Footer />
    </section>
      {/* ================= FLOATING WHATSAPP BUTTON ================= */}
      <a
        href="https://wa.me/919999999999" // Replace with your actual WhatsApp number
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 hover:bg-[#20bd5a] transition-all duration-300 z-50 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={32} />
      </a>

    </div>
  );
}