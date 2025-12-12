import React from "react";
import profilePhoto from "../assets/Chanchala_Sidar.png"; 
const Home = () => {
  return (
    <section
      id="home"
      className="bg-gray-800 text-white min-h-screen flex flex-col justify-center items-center px-6"
    >
      <div className="flex flex-col md:flex-row items-center max-w-6xl w-full">
        <div className="md:w-2/3 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold">Chanchala Sidar</h1>
          <h2 className="text-xl md:text-2xl text-blue-400">
            A Frontend Web Developer
          </h2>
          <p className="text-gray-300 max-w-lg">
            Passionate about building highly performant, user-friendly, and responsive web applications.
            I focus on creating clean, maintainable code and intuitive user experiences that bridge design and functionality.
          </p>
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded mt-4 inline-block"
          >
            View My Projects →
          </a>
        </div>

        <div className="md:w-1/3 flex justify-center mt-10 md:mt-0">
          <div className="w-80 h-80 rounded-full overflow-hidden"> {/* Bigger circle */}
            <img
              src={profilePhoto}
              alt="Profile Photo"
              className="w-full h-full object-cover object-top" // object-top shifts image down
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
