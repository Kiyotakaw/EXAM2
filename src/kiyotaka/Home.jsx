import React from "react";
import profileImg from "../assets/ngea.jpg"; // Make sure the path is correct

export default function Home() {
  return (
    <section className="fadeInUp">
      <div className="max-w-3xl mx-auto text-center"> {/* center everything horizontally */}

        {/* Profile Image at Top Center */}
        <div className="mb-8 flex justify-center">
          <img
  src={profileImg}
  alt="Kiyotaka Kuboki"
  className="w-64 h-64 rounded-full object-cover shadow-lg"
/> {/* Increased size to w-48 and h-48 */}

        </div>

        <p className="text-blue-400 tracking-wide uppercase">
          Aspiring Student Frontend Developer
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Hi, I'm <span className="text-blue-400">Kiyotaka Kuboki</span>
          <br />
          building clean & modern <br />
          web experiences
        </h1>

        <p className="text-gray-400 mt-6">
          I am a computer science student and a fast learner who enjoys building
          clean, modern user interfaces using React and Tailwind. I focus on
          usability, performance, and continuously improving my skills.
        </p>

      </div>
    </section>
  );
}
