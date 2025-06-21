import React from "react";

const Footer = () => {
  return (
    <footer className="bg-s1 text-gray-300 font-inter px-6 py-10 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-bold text-white text-lg font-poppins">Lumio</p>
          <p className="text-gray-400 mt-1">
            © {new Date().getFullYear()} Lumio. All rights reserved.
          </p>
        </div>

        <div className="flex gap-4 text-gray-400">
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;