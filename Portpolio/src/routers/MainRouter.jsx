import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import Home from "../Pages/HomePage/Home";
import About from "../Pages/AboutPage/About";
import Projects from "../Pages/ProjectPage/Projects";
import Contact from "../Pages/ContactPage/Contact";
import Skills from "../Pages/Skills/Skills";

const MainRouter = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/skills" element={<Skills />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};
export default MainRouter;
