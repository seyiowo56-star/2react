import { Routes, Route } from "react-router-dom";
import "./index.css";
import Navbar from "./components/Navbar.jsx";
import Caro from "./components/caro.jsx";
import Course from"./home/Course.jsx";
import Map from"./home/Map.jsx";
import Hero from"./home/Hero.jsx";
import Service from"./home/Service.jsx";
import Testimonial from"./home/Testimonial.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Caro />
      <Course />
      <Map/>
      <Hero />
      <Service/>
      < Testimonial/>
    </>
  );
};