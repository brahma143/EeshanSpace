import "./Home.css";
import eeshanLogo from "../assets/eeshan-logo.png";
//import eeshan from "../assets/eeshan 5.png";
//import workEatEeshan from "../assets/workEatEeshan.png";
import Facilities from "../Facilities/Facilities";
import Footer from "../Footers/Footer";
//import Hero from "../IntroSec/Hero";
import Hero1 from "../IntroSec/Hero1";
import About from "../About/About";
//import { Link } from "react-router-dom";
//import Footer from "../Footers/Footer";

function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <img src={eeshanLogo} alt="Eeshan Logo" className="logo-img" />
          <h2>Eeshan Co-Living Space</h2>
        </div>

        <ul className="navbar-links">
          <li>
            <a href="home">Home</a>
          </li>
          <li>
            <a href="#rooms">Location</a>
          </li>
          <li>
            <a href="#Our Premium">Our Premium</a>
          </li>
          <li>
            <a href="facilities">Facilities</a>
          </li>
          <li>
            <a href="foodAndRules">Food & rules</a>
          </li>
          <li>
            <a href="contact">Contact</a>
          </li>
        </ul>

        <button className="book-btn">Book Now</button>
      </nav>

      {/* Hero Section */}
      {/* <section className="hero" style={{ backgroundImage: `url(${eeshan})` }}>
        <div className="hero-overlay">
          <div className="hero-content">
            <h2>Welcome to Eeshan Co-Living Space</h2>

            <p>Comfortable Living, Affordable Pricing & Premium Amenities</p>

            <button>Explore Rooms</button>
          </div>
        </div>
      </section> */}
       <section>
        <Hero1 />
       </section>
      {/* ======================= About Section ======================= */}
{/* Floating Background Circles */}
 {/* Stats Section */}
      {/* <section className="about" id="about">
        
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>
        <div className="circle circle3"></div>
        <div className="circle circle4"></div>
        <div className="circle circle5"></div>
        <div className="circle circle6"></div>

        <div className="about-container">
          <div className="about-image">
            <img src={workEatEeshan} alt="Eeshan Co-Living Space" />
          </div>

          <div className="about-content">
            <h2>About Eeshan Co-Living Space</h2>

            <p>
              Welcome to Eeshan Co-Living Space, your home away from home. We
              provide safe, modern, and affordable accommodation designed for
              students, working professionals, and young individuals who seek
              comfort, convenience, and community living.
            </p>

            <p>
              Our fully furnished rooms come with high-speed Wi-Fi, housekeeping
              services, laundry facilities, 24/7 security, power backup, and
              spacious common areas. We create a vibrant environment where
              residents can focus on their careers, studies, and personal growth
              while enjoying a comfortable lifestyle.
            </p>
          </div>
        </div>

       
        <div className="stats">
          <div className="stat-card">
            <h3>50+</h3>
            <p>Rooms</p>
          </div>

          <div className="stat-card">
            <h3>100+</h3>
            <p>Happy Residents</p>
          </div>

          <div className="stat-card">
            <h3>24/7</h3>
            <p>Security</p>
          </div>

          <div className="stat-card">
            <h3>Fast</h3>
            <p>Wi-Fi</p>
          </div>
        </div>
        
      </section> */}
       
       <section>
        <About />
       </section>
        
       {/* Facilities */}
       <section>
        <Facilities />
        </section>

      {/* Contact & Footer */}
     <section>
      <Footer />
      </section>
    </>
  );
}

export default Home;
