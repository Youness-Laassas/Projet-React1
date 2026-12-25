import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Program from "./components/Program";
import Project from "./components/Project";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Program />
        <Project />
        <CTA
          title="Construisez votre première page React."
          text="Un brief, cinq jours, un projet livré."
          email="contact@najm-digital.ma"
        />
      </main>
      <Footer />
    </>
  );
}
