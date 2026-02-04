import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Home from "../kiyotaka/Home";
import About from "../kiyotaka/About";
import Skills from "../kiyotaka/Skills";
import Projects from "../kiyotaka/Projects";
import Reviews from "../kiyotaka/Reviews";
import ReviewDetails from "../kiyotaka/ReviewDetails";
import Contact from "../kiyotaka/Contact";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/reviews/:id" element={<ReviewDetails />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}
