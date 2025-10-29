import React from "react";

const Hero = ({ title }) => {
  return (
    <section className="hero text-center p-5 bg-light">
      <h1>{title || "Welcome to Zerodha Clone"}</h1>
    </section>
  );
};

export default Hero;
