import "./Footer.css";
import eeshanLogo from "../assets/eeshan-logo.png";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaThreads,
  FaTelegram,
} from "react-icons/fa6";

import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="footer-glow"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}

          <div className="animate-fade-up">
            <div className="flex items-center gap-4 mb-5">
              <img
                src={eeshanLogo}
                alt="Eeshan Logo"
                className="w-14 h-14 rounded-xl shadow-lg"
              />

              <div>
                <h2 className="text-2xl font-bold">Eeshan</h2>

                <span className="text-indigo-400">Co-Living Space</span>
              </div>
            </div>

            <p className="text-slate-400 leading-7">
              Premium accommodation for students and working professionals with
              modern facilities, safety, comfort, and vibrant community living.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <a href="#" className="social-link">
                <FaWhatsapp />
                <span>WhatsApp</span>
              </a>

              <span className="separator">|</span>

              <a href="#" className="social-link">
                <FaInstagram />
                <span>Instagram</span>
              </a>

              <span className="separator">|</span>

              <a href="#" className="social-link">
                <FaFacebookF />
                <span>Facebook</span>
              </a>

              <span className="separator">|</span>

              <a href="#" className="social-link">
                <FaXTwitter />
                <span>X</span>
              </a>

              <span className="separator">|</span>

              <a href="#" className="social-link">
                <FaThreads />
                <span>Threads</span>
              </a>

              <span className="separator">|</span>

              <a href="#" className="social-link">
                <FaTelegram />
                <span>Telegram</span>
              </a>

              <span className="separator">|</span>

              <a href="#" className="social-link">
                <FaLinkedinIn />
                <span>LinkedIn</span>
              </a>

              <span className="separator">|</span>

              <a href="#" className="social-link">
                <FaYoutube />
                <span>YouTube</span>
              </a>

              <span className="separator">|</span>

              <a href="#" className="social-link">
                <MdEmail />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div className="animate-fade-up delay-200">
            <h3 className="footer-heading">Quick Links</h3>

            <ul className="footer-links">
              <li>Home</li>
              <li>About Us</li>
              <li>Facilities</li>
              <li>Gallery</li>
              <li>Testimonials</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Policies */}

          <div className="animate-fade-up delay-300">
            <h3 className="footer-heading">Policies</h3>

            <ul className="footer-links">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Refund Policy</li>
              <li>Accommodation Rules</li>
            </ul>
          </div>

          {/* Contact */}

          <div className="animate-fade-up delay-500">
            <h3 className="footer-heading">Contact Info</h3>

            <div className="space-y-5 text-slate-400">
              <p>
                📍 Hyderabad,
                <br />
                Telangana, India
              </p>

              <p>📞 +91 9676161999</p>

              <p>✉ support@eeshancoliving.com</p>
            </div>
          </div>
        </div>

        {/* Divider */}

        <div className="mt-14 mb-8 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>

        {/* Bottom */}

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
          <p>© 2026 Eeshan Co-Living Space. All Rights Reserved.</p>

          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition">
              Terms
            </span>

            <span className="hover:text-white cursor-pointer transition">
              Privacy
            </span>

            <span className="hover:text-white cursor-pointer transition">
              Contact
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
