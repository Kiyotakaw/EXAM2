import React from "react";
import { FaReact, FaJsSquare, FaHtml5, FaGithub, FaCss3Alt } from "react-icons/fa";

const projects = [
  {
    title: "Portfolio Website",
    tech: "React • Tailwind • Vite",
    description: "A modern portfolio site featuring smooth navigation, animations, and a clean UI.",
    link: "#",
  },
  {
    title: "Todo App",
    tech: "React • Local Storage",
    description: "A simple task manager with persistent data, filters, and a clean minimalist layout.",
    link: "#",
  },
  {
    title: "E-commerce UI",
    tech: "React • Tailwind • Stripe",
    description: "A sleek e-commerce interface with product cards, cart, and checkout design.",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-8">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="wireframe p-6 rounded-xl text-center hover:border-blue-500 transition"
            >
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="text-gray-400 mt-4">{project.description}</p>
              <a href={project.link} className="inline-block text-blue-400 hover:text-white border border-blue-400 px-4 py-2 rounded">
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
