import React from "react";
import { Link } from "react-router-dom";
import "./FooterComponent.css";
import { HashLink } from 'react-router-hash-link';
import { FaClock, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import { useState, useEffect } from "react";

function FooterComponent() {

  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
  const updateDateTime = () => {
    const now = new Date();

    setTime(
      now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      })
    );

    setDate(
      now.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    );
  };

  updateDateTime();

  const interval = setInterval(updateDateTime, 1000);

  return () => clearInterval(interval);
}, []);

  return (
   <div>
     <footer className="footer">
        <div className="footer-container">

        <div className="footer-column">
          <h2 className="footer-logo">Chic Lighting & Design</h2>

          <p className="footer-text">
            Creating sophisticated lighting solutions that transform every
            atmosphere with timeless expertise and craftsmanship since 1994.
          </p>
        </div>

        <div className="footer-column">
          <h4>SITEMAP</h4>

          <div className="footer-links">
            <Link to="/catalog">Catalog Overview</Link>
            <HashLink smooth to="/about#faq">FAQs</HashLink>  
            <Link to="/gallery">Gallery</Link>
            <Link to="/about">About</Link>
          </div>
        </div>

        <div className="footer-column">
          <h4>CONTACT US</h4>

          <div className="contact-info">
            <p>Studio: 5 Oluyole Street, Jericho, Ibadan, Oyo State, Nigeria.</p>
            <p>Architectural Line: +234 812 345 6789</p>
            <p>Email: info@chiclighting.ng</p>
          </div>

          <p className="copyright">
            © 2026 Chic Lighting & Design. All rights reserved.
          </p>
        </div>

        </div>

      
     </footer>
    <div
      className="footer-ticker"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="ticker-track">
       <div className="ticker-item">
          <FaClock />
          <span>{time}</span>
        </div>

        <div className="ticker-item">
          <FaCalendarAlt />
          <span>{date}</span>
        </div>

        <div className="ticker-item">
          <FaMapMarkerAlt />
          <span>Worldwide Shipping Available</span>
        </div>

        <div className="ticker-item highlight">
          NEW COLLECTION ARRIVING IN 3 DAYS
        </div>

        {/* Duplicate for seamless scrolling */}
        <div className="ticker-item">
          <FaClock />
          <span>{time}</span>
        </div>

        <div className="ticker-item">
          <FaCalendarAlt />
          <span>{date}</span>
        </div>

        <div className="ticker-item">
          <FaMapMarkerAlt />
          <span>Worldwide Shipping Available</span>
        </div>

        <div className="ticker-item highlight">
          NEW COLLECTION ARRIVING IN 3 DAYS
        </div>
      </div>
    </div>
   </div>
  );
}

export default FooterComponent;