import React from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-slate-900 py-16">

      <div className="max-w-6xl mx-auto px-6 py-8 bg-gray-800 rounded-3xl shadow-2xl border border-gray-700">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-slate-300 text-lg">
            I am open to opportunities and would love to hear from you. Let's connect!
          </p>
        </div>

        {/* Main content: left & right panels */}
        <div className="flex flex-col md:flex-row gap-10">
          {/* Left Panel: Contact Cards */}
          <div className="md:w-1/2 space-y-6">
            {[
              { icon: <FaEnvelope />, label: "Email", value: "chanchalasidar24@navgurukul.org" },
              { icon: <FaLinkedin />, label: "LinkedIn", value: "https://www.linkedin.com/in/chanchala-sidar/" },
              { icon: <FaGithub />, label: "GitHub", value: "https://github.com/Chanchala7654321" },
              { icon: <FaPhone />, label: "Phone", value: "+123 456 7890" },
              {  label: "Location", value: "Jashpur, Chhattisgarh, India" },
              // { icon: <FaMapMarkerAlt />, label: "Location", value: "Jashpur, Chhattisgarh, India" },
              
            ].map((contact, index) => (
              <div
                key={index}
                className="flex items-center rounded-lg p-4 hover:bg-blue-500 transition-all duration-300"
                style={{ backgroundColor: "#081822" }}
              >
                <span className="text-blue-400 text-2xl mr-4">{contact.icon}</span>
                <div>
                  <p className="text-white font-semibold">{contact.label}</p>
                  <p className="text-slate-300">{contact.value}</p>
                </div>
              </div>
            ))}
          </div>


          {/* Right Panel: Contact Form */}
          <div
            className="md:w-1/2 rounded-lg p-8 shadow-lg"
            style={{ backgroundColor: "#081822" }}
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Send a Quick Message</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-slate-300 mb-1">Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 rounded bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-3 rounded bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Message</label>
                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full p-3 rounded bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
