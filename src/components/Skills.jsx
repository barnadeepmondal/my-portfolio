
import React from "react";

const Skills = () => {

  const skillCategories = [
    {
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces.",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Tailwind CSS",
      ],
    },
    {
      title: "Backend Development",
      description: "Developing server-side applications and APIs.",
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "REST APIs",
      ],
    },
    {
      title: "State Management",
      description: "Managing application data and authentication states.",
      skills: [
        "Redux Toolkit",
        "React Hooks",
        "Context API",
      ],
    },
    {
      title: "Tools & Technologies",
      description: "Tools used for development and project management.",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Vercel",
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Heading */}
        <div className="mb-14">

          <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
            What I Work With
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-black">
            Technical Skills<span className="text-gray-400">.</span>
          </h2>

          <p className="text-gray-500 mt-5 max-w-2xl leading-8">
            Technologies and tools I have learned and worked with
            to develop modern web applications and full-stack projects.
          </p>

        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 gap-7">

          {skillCategories.map((category, index) => (

            <div
              key={category.title}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >

              <div className="flex items-center gap-4 mb-5">

                <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center text-lg font-bold">
                  0{index + 1}
                </div>

                <h3 className="text-xl font-semibold">
                  {category.title}
                </h3>

              </div>

              <p className="text-gray-500 text-sm leading-7 mb-6">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill) => (

                  <span
                    key={skill}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:border-black hover:text-black transition"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Skills;
