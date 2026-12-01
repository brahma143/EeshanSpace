import "./Hero.css";
//import eeshan from "../assets/eeshan-building.jpg";
import eeshan from "../assets/eeshan 5.png";


export default function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${eeshan})` }}
    >
      <div className="hero-overlay">

        {/* Floating Effects */}
        <div className="hero-glow glow-1"></div>
        <div className="hero-glow glow-2"></div>
        <div className="hero-glow glow-3"></div>

        <div className="hero-content">

          <span className="hero-badge">
            ✨ Premium Co-Living Experience
          </span>

          <h1>
            Welcome to
            <span> Eeshan</span>
            <br />
            Co-Living Space
          </h1>

          <p>
            Comfortable Living, Affordable Pricing & Premium Amenities
            designed for students and working professionals.
          </p>

          <div className="hero-buttons">
            <button className="explore-btn">
              Explore Rooms
            </button>

            <button className="visit-btn">
              Book a Visit
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <h3>50+</h3>
              <span>Premium Rooms</span>
            </div>

            <div className="stat">
              <h3>100+</h3>
              <span>Residents</span>
            </div>

            <div className="stat">
              <h3>24/7</h3>
              <span>Security</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}