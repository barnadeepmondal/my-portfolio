
import React from "react";

const currentYear = new Date().getFullYear();

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto">

          <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-black">
            Contact Me<span className="text-gray-400">.</span>
          </h2>

          <p className="text-gray-500 mt-6 leading-8">
            I am currently looking for opportunities to start my
            professional career as a Full Stack Developer.
            Feel free to contact me for job opportunities,
            collaboration or professional inquiries.
          </p>

          {/* Email Address */}
          <div className="mt-10 space-y-7">

            <div>
              <p className="text-sm text-gray-400 mb-2">
                EMAIL ADDRESS
              </p>

              <a
                href="mailto:barnadeepm@gmail.com"
                className="text-lg font-semibold text-black hover:text-gray-500 transition"
              >
                barnadeepm@gmail.com
              </a>
            </div>

            {/* Phone Number */}
            <div>
              <p className="text-sm text-gray-400 mb-2">
                PHONE NUMBER
              </p>

              <a
                href="tel:+917439738809"
                className="text-lg font-semibold text-black hover:text-gray-500 transition"
              >
                +91 7439738809
              </a>
            </div>

          </div>

          {/* Gmail Button */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=barnadeepm@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-10 px-7 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition"
          >
            Send Me an Email ↗
          </a>

        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 mt-20 pt-8 text-center">
        <p className="text-sm text-gray-400">
          © {currentYear} Barnadeep Mondal. All Rights Reserved.
        </p>
      </div>
    </section>
  );
};

export default Contact;
