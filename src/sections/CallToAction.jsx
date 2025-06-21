import React from "react";

const CallToAction = () => {
  return (
    <section className="bg-gradient-to-b from-s2 to-s1 py-20 text-center px-6">
      <h2 className="text-4xl md:text-5xl font-bold text-white font-poppins mb-6">
        Ready to Create Stunning AI Art?
      </h2>
      <p className="text-p5 font-inter max-w-xl mx-auto mb-8">
        Generate high-quality images and videos with just a prompt. Lumio is free to try — no credit card required.
      </p>

      <a
        href="#"
        className="inline-block bg-p1 hover:bg-p2 text-s1 font-bold font-poppins text-lg px-8 py-4 rounded-2xl shadow-2xl transition-all duration-300"
      >
        Try Lumio Now
      </a>
    </section>
  );
};

export default CallToAction;