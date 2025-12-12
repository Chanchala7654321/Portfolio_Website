import React from "react";

const About = () => {
  return (
    <section id="about" className="bg-gray-900 text-white py-20 text-center">
      <h2 className="text-3xl font-bold mb-6">What I Offer</h2>
      <div className="flex flex-col md:flex-row justify-center gap-6 max-w-5xl mx-auto">
        <div className="bg-gray-800 p-6 rounded-lg flex-1">
          <h3 className="font-semibold mb-2">Performance Optimization</h3>
          <p>Writing efficient, clean code to ensure fast load times and smooth user interaction on all devices.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg flex-1">
          <h3 className="font-semibold mb-2">Robust Responsiveness</h3>
          <p>Expertise in mobile-first design, guaranteeing pixel-perfect layouts across desktops, tablets, and phones.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg flex-1">
          <h3 className="font-semibold mb-2">Seamless Collaboration</h3>
          <p>Proficient in Git workflows and agile methodologies, working closely with design and backend teams to deliver features.</p>
        </div>
      </div>
    </section>
  );
};

export default About;
