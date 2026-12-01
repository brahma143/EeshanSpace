//import { useState } from 'react'
//import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./HomePage/Home";
//import Login from './LoginRegPage/Login'
import Footer from "./Footers/Footer";
import Facilities from "./Facilities/Facilities";
import Hero1 from "./IntroSec/Hero1";
import Login from "./LoginRegPage/Login";
import Signup from "./LoginRegPage/Signup";
import Layout from "./HomePage/Layout";
import FoodAndRules from "./HomePage/FoodAndRules";
import ContactPage from "./HomePage/ContactPage";

function App() {
  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Layout/>}>  
          <Route index  element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/footer" element={<Footer />} />
          <Route path="/facilities" element={<Facilities />} />
          {/* Home Page */}
          <Route path="/" element={<Hero1 />} />

          {/* Redirect Targets */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/foodAndRules" element={<FoodAndRules />} />
          <Route path="/contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
