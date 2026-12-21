
import React from "react";
import profile from "../assets/profile.jpg";
import resume from "../assets/Barnadeep- Mondal-Resume.pdf";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-white pt-24 pb-16"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase mb-5">
              Welcome To My Portfolio
            </p>

            <h1 className="text-5xl md:text-7xl font-bold text-black leading-tight">
              Hi, I'm
              <span className="block">
                Barnadeep Mondal<span className="text-gray-400">.</span>
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-gray-600 mt-6">
              Full Stack Developer / MERN Stack Developer
            </h2>

            <p className="text-gray-500 leading-8 mt-6 max-w-xl">
              I am a Computer Engineering graduate passionate about
              building responsive and user-friendly web applications.
              I enjoy working with React, Node.js, Express.js and MongoDB
              to create practical web solutions.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#projects"
                className="px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition"
              >
                View My Work →
              </a>

              <a
                href="#contact"
                className="px-6 py-3 border border-gray-300 text-black rounded-lg font-medium hover:bg-gray-100 transition"
              >
                Contact Me
              </a>

              <a
                href={resume}
                download="Barnadeep-Mondal-Resume.pdf"
                className="px-6 py-3 border border-gray-300 text-black rounded-lg font-medium hover:bg-gray-100 transition"
              >
                Download Resume ↓
              </a>

            </div>

            {/* Social Links */}
            <div className="flex gap-6 mt-10">
              <a
                href="https://github.com/barnadeepmondal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-black font-medium transition"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-black font-medium transition"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Right Profile Image */}
          <div className="flex justify-center md:justify-end">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center">
              <img
                src={profile}
                alt="Barnadeep Mondal"
                className="w-full h-full object-contain object-center"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;
