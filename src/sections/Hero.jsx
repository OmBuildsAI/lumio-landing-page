import React from "react";

const Hero = () => {
  return (
    <section className="bg-s1 text-white min-h-screen flex flex-col justify-center items-center px-6 sm:px-10 text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 font-poppins leading-tight">
        Create Stunning AI Art Instantly
      </h1>

      <p className="text-base sm:text-lg md:text-xl text-p5 mb-8 font-inter max-w-2xl">
        Generate mesmerizing images and videos using Lumio's cutting-edge AI tools.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button className="btn cursor-pointer">
          Get Started
        </button>

        <button className="btn border border-p1 text-p1 bg-transparent hover:bg-p1 hover:text-black cursor-pointer">
          Explore
        </button>
      </div>
    </section>
  );
};

export default Hero;