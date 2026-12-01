import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import eeshanLogo from "../assets/eeshan-logo.png";
import "./NavbarMain.css";

export default function NavbarMain() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const location = useLocation();

  // Close mobile menu whenever the route changes
  // (useEffect is not strictly needed if we just use onClick, but this is a good fallback)
  
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="navbar">
      {/* LOGO SECTION */}
      <div className="navbar-logo">
        <Link to="/" onClick={closeMenu}>
          <img src={eeshanLogo} alt="Eeshan Logo" className="logo-img" />
        </Link>
        <h2>Eeshan Co-Living Space</h2>
      </div>

      {/* NAVIGATION LINKS & BUTTON (Wrapped for mobile toggle) */}
      <div className={`navbar-menu ${isMobileMenuOpen ? "active" : ""}`}>
        <ul className="navbar-links">
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/location" onClick={closeMenu}>Location</Link></li>
          <li><Link to="/rooms" onClick={closeMenu}>Our Premium</Link></li>
          <li><Link to="/facilities" onClick={closeMenu}>Facilities</Link></li>
          <li><Link to="/foodAndRules" onClick={closeMenu}>Food & rules</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
        </ul>

        <Link to="/signup" className="book-btn-link" onClick={closeMenu}>
          <button className="book-btn">Book Now</button>
        </Link>
      </div>

      {/* MOBILE HAMBURGER BUTTON */}
      <button 
        className="mobile-toggle" 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </nav>
  );
}