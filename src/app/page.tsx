"use client";

import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 flex flex-col justify-center items-center text-center px-6">
      {/* Beautiful Heading */}
      <h1 className="text-5xl font-extrabold text-white drop-shadow-lg mb-6">
        Express Yourself with Stunning Tattoos
      </h1>

      {/* Description */}
      <p className="text-lg text-gray-100 max-w-2xl mb-10">
        Tattoos are more than art – they are a reflection of your identity, 
        emotions, and creativity. Explore timeless designs and bold ideas 
        that define your story.
      </p>

      {/* Tattoo Image */}
      <div className="mb-10">
        <img
          src="ta.jpg"
          alt="Tattoo Design"
          className="rounded-xl shadow-lg max-w-full h-auto"
        />
      </div>

      {/* Start Button */}
      <button className="px-8 py-3 bg-black text-white text-lg font-semibold rounded-full shadow-lg hover:bg-gray-800 transition">
        Start Now
      </button>
    </div>
  );
};

export default HomePage;
