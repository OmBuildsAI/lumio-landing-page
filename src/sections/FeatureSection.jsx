import React from "react";
import { FaImage, FaVideo, FaPaintBrush, FaBolt } from "react-icons/fa";

const features = [
  {
    icon: <FaImage size={32} />,
    title: "AI Image Generation",
    description: "Turn text prompts into breathtaking images instantly.",
  },
  {
    icon: <FaVideo size={32} />,
    title: "AI Video Creation",
    description: "Bring motion to your creativity with stunning video.",
  },
  {
    icon: <FaPaintBrush size={32} />,
    title: "Artistic Styles",
    description: "Choose from a variety of styles for personalized results.",
  },
  {
    icon: <FaBolt size={32} />,
    title: "Fast & Intuitive",
    description: "Enjoy blazing fast generation with a simple UI.",
  },
];

const FeatureSection = () => {
  return (
    <section className="bg-s2 text-white py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-4 font-poppins">Powerful Features</h2>
      <p className="text-gray-300 max-w-xl mx-auto mb-12 font-inter">
        Lumio packs everything you need to bring your ideas to life with AI.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div key={index} className="card flex flex-col items-center text-center">
            <div className="mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2 font-poppins">{feature.title}</h3>
            <p className="text-sm text-gray-300 font-inter">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;