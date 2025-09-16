import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Discover Your Next Favorite Style</h1>
        <p className="hero-subtext">
          Shop the latest trends with unbeatable prices.  
          Quality, comfort, and style all in one place.
        </p>
        <button className="hero-btn">Shop Now</button>
      </div>

      <div className="hero-image">
        <img
          src="src/assets/shopping.jpg" 
          alt="Shopping"
        />
      </div>
    </section>
  );
};

export default Hero;
