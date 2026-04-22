import React, { useState } from "react";

// Sample project data
const projectsData = [
  // {
  //   id: 1,
  //   category: "Fullstack",
  //   title: "E-commerce Dashboard",
  //   tech: "React, Redux, Tailwind CSS, Node.js, MongoDB",
  //   description:
  //     "A comprehensive dashboard for monitoring sales metrics, user activity, and inventory. Features real-time charts and administrative data management.",
  //   github: "#",
  //   demo: "#",
  // },
  // {
  //   id: 2,
  //   category: "Frontend",
  //   title: "Task Management App",
  //   tech: "React, Firebase, Context API",
  //   description:
  //     "A full-stack application allowing users to create, organize, and track daily tasks. Includes drag-and-drop functionality and robust state management.",
  //   github: "#",
  //   demo: "#",
  // },
  // {
  //   id: 3,
  //   category: "Frontend",
  //   title: "Portfolio V2",
  //   tech: "Next.js, TypeScript, SCSS Modules",
  //   description:
  //     "The second iteration of my professional portfolio, built for speed and SEO. Utilized server-side rendering for improved performance and modern styling.",
  //   github: "#",
  //   demo: "#",
  // },
  // {
  //   id: 4,
  //   category: "Fullstack",
  //   title: "Chat App",
  //   tech: "React, Node.js, Socket.io",
  //   description:
  //     "Real-time chat application with private and group messaging. Supports emoji, notifications, and online/offline indicators.",
  //   github: "#",
  //   demo: "#",
  // },

  {
    id: 4,
    category: "Frontend",
    title: "Weather Dashboard",
    tech: "React, OpenWeather API, Tailwind CSS",
    description:
      "A real-time weather application that fetches data from the OpenWeather API. Features include dynamic backgrounds based on weather conditions and a 5-day forecast.",
    github: "https://github.com/Chanchala7654321/Weather_App",
    demo: "https://weather-app-tau-one-86.vercel.app/",
  },
  {
    id: 5,
    category: "Frontend",
    title: "To-Do List Application",
    tech: "JavaScript, HTML5, CSS3",
    description:
      "Added, deleted, and completed tasks using JavaScript DOM manipulation without page reload. Designed a simple and responsive UI for smooth usage across devices.",
    github: "https://github.com/Chanchala7654321/Todolist",
    demo: "https://chanchala7654321.github.io/Todolist/",
  },
  {
    id: 6,
    category: "Frontend",
    title: "Personal Portfolio Website",
    tech: "HTML5, CSS3",
    description:
      "Built a fully responsive portfolio using Flexbox and CSS Grid for consistent viewing on all devices. Created a clean and professional UI to showcase projects and skills effectively.",
    github: "https://github.com/Chanchala7654321/Bio",
    demo: "https://chanchala7654321.github.io/Bio/",
  },
  {
    id: 7,
    category: "Frontend",
    title: "Trip Calculator",
    tech: "JavaScript, HTML5, CSS3",
    description:
      "Implemented an interactive quantity counter and Trip Calculator using JavaScript to enhance user experience and functionality. Designed a modern and responsive UI to effectively highlight product details.",
    github: "https://github.com/Chanchala7654321/Trip-Calculator",
    demo: "https://chanchala7654321.github.io/Trip-Calculator/",
  },
  {
    id: 9,
    category: "Games",
    title: "Number Guessing Game",
    tech: "JavaScript, CSS3, HTML5",
    description:
      "An interactive logic game where users guess a hidden number. Includes score tracking, high-score persistence, and dynamic UI feedback based on user input.",
    github: "https://github.com/Chanchala7654321/Guess-Game",
    demo: "https://guess-game-theta-six.vercel.app/",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-16 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <h2 className="text-3xl font-bold text-center mb-4">My Work</h2>
        <p className="text-center mb-8 text-gray-400">
          Explore the projects I've built, categorized by technology focus.
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {["All", "Fullstack", "Frontend"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                filter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <p className="text-sm text-blue-400 font-medium mb-1">
                {project.category.toUpperCase()}
              </p>
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-3">{project.tech}</p>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-blue-700 rounded hover:bg-blue-600 text-sm transition"
                >
                  GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600 text-sm transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
