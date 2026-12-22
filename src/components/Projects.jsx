
import React from "react";

import taskflowImage from "../assets/taskflow.png";
import ecommerceImage from "../assets/ecommerce.png";
import counterImage from "../assets/counter.png";

const projects = [
  {
    title: "TaskFlow",
    category: "Full Stack Web Application",
    description:
      "A full-stack task management application featuring user registration, login, JWT authentication, protected routes, task management and an admin dashboard.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
    image: taskflowImage,
    liveLink: "https://task-flow-nu-one-72.vercel.app/",
    githubLink: "https://github.com/barnadeepmondal/TaskFlow",
  },
  {
    title: "E-commerce Website",
    category: "Frontend Web Application",
    description:
      "A responsive E-commerce frontend website built with React and Tailwind CSS, focusing on a clean user interface and modern real-estate experience.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    image: ecommerceImage,
    liveLink: "https://ecommerce1-taupe-omega.vercel.app/",
    githubLink: "https://github.com/barnadeepmondal/Ecommerce1",
  },
  {
    title: "Counter App",
    category: "React Application",
    description:
      "An interactive counter application built with React, demonstrating component-based development, state management and event handling.",
    technologies: ["React.js", "JavaScript", "React Hooks"],
    image: counterImage,
    liveLink: "https://counter-kappa-ashen.vercel.app/",
    githubLink: "https://github.com/barnadeepmondal/Counter",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <div className="mb-14">
          <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
            My Recent Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-black">
            Projects<span className="text-gray-400">.</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl">
            Here are some of the projects I have built using modern web
            technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition duration-300"
            >

              {/* Project Screenshot */}
              <div className="h-56 bg-gray-100 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover object-top hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-7">

                <p className="text-sm text-gray-400 font-medium mb-2">
                  {project.category}
                </p>

                <h3 className="text-2xl font-bold text-black mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-7 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">

                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                  >
                    Live Demo ↗
                  </a>

                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 border border-gray-300 text-black rounded-lg text-sm font-medium hover:bg-gray-100 transition"
                    >
                      GitHub ↗
                    </a>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
