import React from "react";

export default function Contact() {
  return (
    <section className="fadeInUp py-20">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <h2 className="text-4xl font-extrabold text-white">
          Let’s work together
        </h2>
        <p className="text-gray-400 text-lg">
          I’m open to opportunities — whether you have a project to discuss,
          want to collaborate, or simply want to say hi 👋
        </p>
        <div className="space-y-2">
          <p className="text-gray-300">
            Email:{" "}
            <a
              href="mailto:kiyotakakuboki@gmail.com"
              className="text-blue-400 hover:underline"
            >
              kiyotakakuboki@gmail.com
            </a>
          </p>
          <p className="text-gray-300">
            Phone:{" "}
            <a href="tel:+1234567890" className="text-blue-400 hover:underline">
              +63 912 345 6789
            </a>
          </p>
        </div>
        <div className="flex justify-center gap-6 pt-4 text-gray-400">
          <a href="https://github.com" target="_blank" className="hover:text-white">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" className="hover:text-white">
            LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" className="hover:text-white">
            Twitter
          </a>
        </div>
        <div>
          <a
            href="mailto:kiyotakakuboki@gmail.com"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
