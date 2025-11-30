"use client";
import { RefObject, useRef } from "react";
import { motion, useScroll } from "motion/react";
import AboutHero from "@/components/AboutHero";
import Header from "@/components/Header";
import MoreAbout from "@/components/MoreAbout";
import Skills from "@/components/Skills";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";

export default function Home() {
  const { scrollYProgress } = useScroll();

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollIntoSection = (ref: RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header
        refs={{ homeRef, aboutRef, projectRef, skillsRef, contactRef }}
        scrollIntoSection={scrollIntoSection}
      />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-red origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />
      <div ref={homeRef} className="scroll-mt-40">
        <AboutHero />
      </div>
      <div ref={aboutRef} className="scroll-mt-40">
        <MoreAbout />
      </div>
      <div ref={skillsRef} className="scroll-mt-40">
        <Skills />
      </div>
      <div ref={projectRef} className="scroll-mt-40">
        <Projects />
      </div>
      <div ref={contactRef} className="scroll-mt-40">
        <ContactUs />
      </div>
      <Footer />
    </>
  );
}
