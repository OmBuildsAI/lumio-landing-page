import React from "react";

const testimonials = [
  {
    name: "Rahul Mehta",
    feedback: "Lumio's AI transformed how we create content. It's fast, accurate, and stunning.",
    image: "/gallery/user1.jpeg",
  },
  {
    name: "Sophia Verma",
    feedback: "I can't believe how easy Lumio makes visual generation. Highly recommended!",
    image: "/gallery/user2.jpeg",
  },
  {
    name: "Nikhil Kamant",
    feedback: "Our marketing team now runs on Lumio. Creativity without limits!",
    image: "/gallery/user3.jpeg",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-s1 py-20 px-6 text-center">
      <h2 className="text-4xl font-bold font-poppins text-white mb-6">
        What People Are Saying
      </h2>
      <p className="text-p5 max-w-xl mx-auto font-inter mb-12">
        Hear directly from users who are transforming their work with Lumio.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-s2 rounded-xl p-6 shadow-2xl flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
          >
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-16 h-16 rounded-full mb-4 object-cover"
            />
            <p className="text-gray-200 font-inter italic mb-3">
              "{testimonial.feedback}"
            </p>
            <h4 className="text-white font-bold font-poppins">
              {testimonial.name}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;