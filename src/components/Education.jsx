import React from "react";

const educationData = [
    {
        degree: "Fellowship in Software Engineering",
        institution: "Navgurukul Foundation for Social Welfare, Jashpur",
        year: "July 2024 - Present",
        description:
            "Participating in intensive, real-world oriented training and projects focused on coding, problem-solving, and technical skills development.",
    },
    {
        degree: "12th Grade",
        institution: "Govt Girls H.S.S. SURANGPANI",
        year: "2019 - 2020",
        description: "Completed higher secondary schooling with a foundation in core subjects.",
    },
    {
        degree: "10th Grade",
        institution: "Holy Cross H.S.S. Pathalgaon",
        year: "2017 - 2018",
        description: "Completed secondary schooling with a focus on overall academic development.",
    },
];

const Education = () => {
    return (
        <section id="education" className="bg-gray-900 py-16 text-white">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">Education & Qualifications</h2>

                <div className="grid gap-8 md:grid-cols-2">
                    {educationData.map((edu, index) => (
                        <div
                            key={index}
                            className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
                        >
                            <h3 className="text-xl font-semibold text-blue-400 mb-2">{edu.degree}</h3>
                            <p className="text-gray-300 font-medium mb-1">{edu.institution}</p>
                            <p className="text-gray-400 text-sm mb-4">{edu.year}</p>
                            <p className="text-gray-300">{edu.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
