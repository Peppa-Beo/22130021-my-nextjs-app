import React from 'react';
import Header from './components/header.js';
import About from './components/about.js';
import Projects from './components/projects.js';
import Contact from './components/contact.js';


export default function Home() {
  return (
    <div className="portfolio-app" style={{ backgroundImage: `url('/background.jpg')` }}>

      {/* Nội dung chính của portfolio */}
      <main>
        {/* Component Giới thiệu */}
        <section id="about">
          <About />
        </section>

        {/* Component Dự án */}
        <section id="projects">
          <Projects />
        </section>

        {/* Component Liên hệ */}
        <section id="contact">
          <Contact />
        </section>
      </main>
    </div>
  );
}