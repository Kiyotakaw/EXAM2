import React from "react";
import {
  FaReact,
  FaJsSquare,
  FaHtml5,
  FaGithub,
  FaCss3Alt,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const skills = [
  { name: "React", icon: <FaReact className="text-6xl text-sky-400 mx-auto mb-4" /> },
  { name: "JavaScript", icon: <FaJsSquare className="text-6xl text-yellow-400 mx-auto mb-4" /> },
  { name: "HTML / CSS", icon: <FaHtml5 className="text-6xl text-orange-500 mx-auto mb-4" /> },
  { name: "Git & GitHub", icon: <FaGithub className="text-6xl text-gray-800 mx-auto mb-4" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-6xl text-teal-400 mx-auto mb-4" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-6xl text-blue-600 mx-auto mb-4" /> },
];

export default function Skills() {
  return (
    <div className="fadeInUp">
      <h2 className="text-3xl font-bold mb-8">Skills & Tools</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skills.map(({ name, icon }) => (
          <div
            key={name}
            className="wireframe p-6 rounded-xl text-center hover:border-blue-500 transition
                       transform hover:scale-105 hover:shadow-lg"
          >
            {icon}
            <p className="mt-2">{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
