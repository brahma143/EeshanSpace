import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Building2,
  Send,
  Calendar,
} from "lucide-react";

export default function ContactPage() {
  // State for the form
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    property: "Premium Stay Pvt Ltd · Eshan Co-Living Space only",
    moveInDate: "",
    foodPlan: "with-food",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form Submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-40 pt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <p className="text-sky-600 font-bold text-xs tracking-wider uppercase mb-2">
            Contact
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Talk to us
          </h1>
          <p className="text-slate-500 text-base">
            Questions about rooms, prices or food? We are happy to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* ================= LEFT COLUMN: CONTACT INFO ================= */}
          <div className="lg:col-span-5 space-y-3">
            
            {/* Call Us Card */}
            <a href="tel:+919676161999" className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="p-2.5 bg-sky-50 text-sky-600 rounded-full group-hover:bg-sky-500 group-hover:text-white transition-colors">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-medium mb-0.5">Call us</p>
                <h3 className="font-bold text-slate-900 text-base">+91-9676161999</h3>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a href="https://wa.me/919676161999" target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="p-2.5 bg-sky-50 text-sky-600 rounded-full group-hover:bg-sky-500 group-hover:text-white transition-colors">
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-medium mb-0.5">WhatsApp</p>
                <h3 className="font-bold text-slate-900 text-base">Chat with us</h3>
              </div>
            </a>

            {/* Email Card */}
            <a href="mailto:eeshancoliving@gmail.com" className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="p-2.5 bg-sky-50 text-sky-600 rounded-full group-hover:bg-sky-500 group-hover:text-white transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-medium mb-0.5">Email</p>
                <h3 className="font-bold text-slate-900 text-base">eeshancoliving@gmail.com</h3>
              </div>
            </a>

            {/* Location Details */}
            <div className="mt-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Where to find us</h3>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600 mt-0.5">
                  <Building2 size={18} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">Premium Stay Pvt Ltd</p>
                  <div className="flex items-center gap-1.5 text-sky-600 font-medium mt-1 text-sm">
                    <MapPin size={14} />
                    <span>Hyderabad</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: BOOKING FORM ================= */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-7">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-1.5">
                Book a room at Eeshan Co-Living Space
              </h2>
              <p className="text-slate-500 text-sm mb-6">
                Tell us a little about yourself and we will get back to you, usually the same day.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name & Mobile Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                      Your name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                      Mobile number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex">
                      <div className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 text-slate-600 font-medium text-sm">
                        +91
                      </div>
                      <input
                        type="tel"
                        name="mobile"
                        required
                        maxLength="10"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-r-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all"
                        placeholder="e.g. 9876543210"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    Email <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all"
                    placeholder="you@example.com"
                  />
                </div>

                {/* Property Select */}
                <div>
                  <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    Property <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="property"
                    value={formData.property}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all appearance-none"
                  >
                    <option value="Premium Stay Pvt Ltd · Men only">Premium Stay Pvt Ltd · Men only</option>
                    <option value="Premium Stay Pvt Ltd · Women only">Premium Stay Pvt Ltd · Women only</option>
                  </select>
                </div>

                {/* Move-in Date & Food Plan Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                      Move-in date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        name="moveInDate"
                        value={formData.moveInDate}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all appearance-none"
                      />
                      <Calendar 
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" 
                        size={18} 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                      Food plan
                    </label>
                    <div className="space-y-2">
                      {/* With Food Option */}
                      <label className="relative flex items-center justify-between px-3.5 py-2 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors bg-white has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50">
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="foodPlan"
                            value="with-food"
                            checked={formData.foodPlan === "with-food"}
                            onChange={handleChange}
                            className="w-3.5 h-3.5 text-sky-600 focus:ring-sky-500 border-slate-300"
                          />
                          <span className="font-medium text-slate-700 text-[13px]">With food</span>
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">₹15,000/mo</span>
                      </label>

                      {/* Without Food Option */}
                      <label className="relative flex items-center justify-between px-3.5 py-2 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors bg-white has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50">
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="foodPlan"
                            value="without-food"
                            checked={formData.foodPlan === "without-food"}
                            onChange={handleChange}
                            className="w-3.5 h-3.5 text-sky-600 focus:ring-sky-500 border-slate-300"
                          />
                          <span className="font-medium text-slate-700 text-[13px]">Without food</span>
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">₹12,000/mo</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    Message <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    name="message"
                    rows="2"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all resize-none"
                    placeholder="Room preference, questions, anything we should know"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm py-3 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(14,165,233,0.39)] hover:shadow-[0_6px_20px_rgba(14,165,233,0.23)] hover:-translate-y-0.5 mt-2"
                >
                  <Send size={16} />
                  Send request
                </button>

                {/* Divider */}
                <div className="relative flex py-1.5 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink-0 mx-3 text-slate-400 text-xs">or</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                {/* Call Button Secondary */}
                <a
                  href="tel:+919676161999"
                  className="w-full flex items-center justify-center gap-2 bg-white border-2 border-slate-200 text-slate-700 font-semibold text-sm py-2.5 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all"
                >
                  <Phone size={16} />
                  Call +91-9676161999
                </a>

              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919676161999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-3.5 rounded-full shadow-[0_10px_20px_rgba(37,211,102,0.3)] hover:scale-110 hover:bg-[#20bd5a] transition-all duration-300 z-50 flex items-center justify-center group"
      >
        <MessageCircle size={28} className="group-hover:animate-pulse" />
      </a>
    </div>
  );
}