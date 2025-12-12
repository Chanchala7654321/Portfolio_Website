import React from "react";

const skills = [
  {
    category: "Core Frontend",
    items: [
      { name: "HTML5/CSS3", level: 90 },
      { name: "JavaScript (ES6+)", level: 55 },
      { name: "React / Hooks", level: 35 },
      { name: "TypeScript", level: 20 },
    ],
  },
  {
    category: "Styling & UI/UX",
    items: [
      { name: "Tailwind CSS", level: 60 },
      { name: "Responsive Design", level: 90 },
      // { name: "Figma / Prototyping", level: 70 },
      // { name: "Sass/Less", level: 60 },
    ],
  },
  {
    category: "Backend & Tools",
    items: [
      { name: "Node.js (Basic)", level: 50 },
      { name: "MongoDB/Firestore", level: 75 },
      { name: "Git & GitHub", level: 70 },
      { name: "Webpack / Vite", level: 50 },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-slate-900 py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <h2 className="text-3xl font-bold text-white mb-12 text-center">
          My Skills & Expertise
        </h2>

        {/* Skill Groups */}
        <div className="space-y-10">
          {skills.map((group) => (
            <div
              key={group.category}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-blue-400 mb-6">
                {group.category}
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-2">
                {group.items.map((skill) => (
                  <div key={skill.name}>
                    {/* Skill Name & Level */}
                    <div className="flex justify-between mb-1">
                      <span className="text-white font-medium">{skill.name}</span>
                      <span className="text-sm text-slate-300">{skill.level}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-700 rounded h-3">
                      <div
                        className="h-3 rounded bg-blue-500 transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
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
