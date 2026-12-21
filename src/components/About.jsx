
import React from "react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
            Get To Know Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-black">
            About Me<span className="text-gray-400">.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* About Description */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              A little introduction
            </h3>

            <p className="text-gray-600 leading-8 mb-5">
              Hello! I'm Barnadeep Mondal, a Computer Engineering
              graduate with a strong interest in Full Stack Web
              Development.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              I enjoy developing web applications and solving
              real-world problems through technology. I have
              worked with modern web technologies including
              React.js, Node.js, Express.js and MongoDB.
            </p>

            <p className="text-gray-600 leading-8">
              I am continuously learning new technologies,
              improving my development skills and looking
              forward to starting my professional journey
              as a Full Stack Developer.
            </p>
          </div>

          {/* Education and Interests */}
          <div className="space-y-6">

            {/* Education */}
            <div className="bg-white p-7 rounded-2xl border border-gray-200">

              <p className="text-sm text-gray-400 font-medium mb-6">
                EDUCATION
              </p>

              {/* Class X */}
              <div className="mb-7">
                <h3 className="text-lg font-semibold">
                  Madhyamik / Class X
                </h3>

                <p className="text-gray-600 mt-2">
                  Narua Shiksha Niketan
                </p>

                <p className="text-gray-500 text-sm">
                  Chandannagar, West Bengal
                </p>

                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                  <span>Year: 2019</span>
                  <span>Percentage: 63%</span>
                  <span>Board: WBBSE</span>
                </div>
              </div>

              <div className="border-t border-gray-200 my-6"></div>

              {/* Class XII */}
              <div className="mb-7">
                <h3 className="text-lg font-semibold">
                  Higher Secondary / Class XII
                </h3>

                <p className="text-gray-600 mt-2">
                  Dr. SP Ghosh Adarsha Sikshalaya
                </p>

                <p className="text-gray-500 text-sm">
                  Chandannagar, West Bengal
                </p>

                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                  <span>Year: 2021</span>
                  <span>Percentage: 69%</span>
                  <span>Board: WBCHSE</span>
                </div>
              </div>

              <div className="border-t border-gray-200 my-6"></div>

              {/* Graduation */}
              <div>
                <h3 className="text-lg font-semibold">
                  B.Tech (Honours) - Computer Science & Engineering
                </h3>

                <p className="text-gray-600 mt-2">
                  Meghnad Saha Institute of Technology
                </p>
                 
                <p className="text-gray-500 text-sm">
                  Kolkata, West Bengal
                </p>
                <p className="text-gray-600 mt-2">
                  CGPA: 7.8 /10
                </p>

                <p className="text-gray-500 text-sm mt-3">
                  Graduate - 2025
                </p>
              </div>

            </div>

            {/* Current Focus */}
            <div className="bg-white p-7 rounded-2xl border border-gray-200">

              <p className="text-sm text-gray-400 font-medium mb-3">
                CURRENT FOCUS
              </p>

              <h3 className="text-xl font-semibold">
                Full Stack Development
              </h3>

              <p className="text-gray-500 mt-2 leading-7">
                Building responsive web applications,
                learning new technologies and improving
                problem-solving skills.
              </p>

            </div>

            {/* Interests */}
            <div className="bg-white p-7 rounded-2xl border border-gray-200">

              <p className="text-sm text-gray-400 font-medium mb-3">
                MY INTERESTS
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {[
                  "Web Development",
                  "Problem Solving",
                  "Technology",
                  "Learning",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
