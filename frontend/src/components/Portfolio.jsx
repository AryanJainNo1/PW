import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
import Experience from './Experience';
import Testimonials from './Testimonials';
import CurrentWork from './CurrentWork';
import Contact from './Contact';
import Footer from './Footer';
import { Toaster } from './ui/toaster';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header activeSection={activeSection} />
      <main>
        <Hero data={portfolioData.personal} />
        <About data={portfolioData} />
        <Projects projects={portfolioData.projects} />
        <Skills skills={portfolioData.skills} />
        <Experience experience={portfolioData.experience} education={portfolioData.education} />
        <Testimonials testimonials={portfolioData.testimonials} />
        <CurrentWork currentWork={portfolioData.currentlyWorkingOn} />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default Portfolio;