import React from "react";
import { FaReact, FaJsSquare, FaHtml5 } from "react-icons/fa";

export default function About() {
  return (
    <section className="py-20 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-6">About Me</h2>
        <p className="text-gray-400 leading-relaxed text-lg">
          I'm <span className="text-blue-400 font-semibold">Kiyotaka Kuboki</span>,
          a recent Bachelor of Science in Computer Science graduate and a highly
          motivated student who is a fast learner, eager to apply and expand my
          web development skills.
          <br /><br />
          I specialize in creating intuitive web experiences using ReactJS, NextJS,
          and modern JavaScript frameworks. With a strong foundation in both
          frontend and full-stack development, I am passionate about crafting
          responsive, user-centric web interfaces.
          <br /><br />
          My training at <span className="text-blue-400 font-semibold">Village88</span>{" "}
          and <span className="text-blue-400 font-semibold">Zuitt BootCamp</span>—
          two of the leading bootcamps in the Philippines—has equipped me with the
          skills to deliver high-performance solutions.
          <br /><br />
          As a student, I pride myself on being a fast learner with a strong
          problem-solving mindset, and I am committed to staying up-to-date with
          industry trends and best practices.
        </p>

        <div className="flex justify-center gap-8 mt-10 text-4xl text-blue-400">
          <FaReact title="React" />
          <FaJsSquare title="JavaScript" />
          <FaHtml5 title="HTML" />
        </div>
      </div>
    </section>
  );
}
