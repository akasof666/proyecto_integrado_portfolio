import React, { useState } from "react";
import "./index.css";

function App() {
  const [language, setLanguage] = useState("es");

  const handleLanguageToggle = () => {
    setLanguage(language === "es" ? "en" : "es");
  };

  // Scroll suave
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const content = {
    es: {
      name: "Sofía Velo Carrasco",
      title: "Desarrolladora Web · Diseñadora Digital",
      location: "Sevilla, España",
      aboutTitle: "Sobre mí",
      about:
        "Soy estudiante de Desarrollo de Aplicaciones Web con gran desempeño académico, apasionada por el diseño y los productos digitales. Tengo experiencia en venta de productos tecnológicos y desarrollo de aplicaciones web modernas. Actualmente mejoro mis habilidades en JavaScript, React, HTML y CSS a través de proyectos personales y profesionales. Hablo inglés con fluidez y me encanta colaborar en entornos creativos y dinámicos.",
      projects: "Proyectos",
      projectsText:
        "Experiencia diseñando y desarrollando aplicaciones web y SaaS. Me enfoco en crear interfaces intuitivas, funcionales y con una excelente experiencia de usuario.",
      footer: "© 2025 Sofía Velo Carrasco · Portfolio personal",
      contact: "Contacto",
      home: "Inicio",
      linkedin: "LinkedIn",
      langLabel: "Idioma",
    },
    en: {
      name: "Sofía Velo Carrasco",
      title: "Web Developer · Digital Designer",
      location: "Seville, Spain",
      aboutTitle: "About Me",
      about:
        "I am a Web Application Development student with strong academic performance, passionate about design and digital products. I have hands-on experience in selling tech products and building modern web applications. I am currently improving my skills in JavaScript, React, HTML, and CSS through personal and professional projects. I speak English fluently and enjoy collaborating in creative and dynamic environments.",
      projects: "Projects",
      projectsText:
        "Experience designing and developing web applications and SaaS. Focused on creating intuitive, functional interfaces with great user experience.",
      footer: "© 2025 Sofía Velo Carrasco · Personal portfolio",
      contact: "Contact",
      home: "Home",
      linkedin: "LinkedIn",
      langLabel: "Language",
    },
  };

  const t = content[language];

  return (
    <div className="portfolio">
      {/*  navbar flotante */}
      <nav className="floating-nav">
        <div className="nav-left">
          <button onClick={() => scrollToSection("inicio")} className="nav-link">
            {t.home}
          </button>
        </div>
        <div className="nav-right">
          <button onClick={() => scrollToSection("projects")} className="nav-link">
            {t.projects}
          </button>
          <a href="mailto:sofiiav@icloud.com" className="nav-link">
            {t.contact}
          </a>
          <a
            href="https://www.linkedin.com/in/sofia-velo-a30a0a310/"
            target="_blank"
            rel="noreferrer"
            className="nav-btn-linkedin"
          >
            {t.linkedin}
          </a>
        </div>
      </nav>

      {/* Selector de idioma debajo del nav */}
      <div className="language-toggle">
        <span>{t.langLabel}:</span>
        <label className="switch">
          <input type="checkbox" onChange={handleLanguageToggle} checked={language === "en"} />
          <span className="slider"></span>
        </label>
        <span>{language === "es" ? "ES" : "EN"}</span>
      </div>

      {/*  Inicio */}
      <header id="inicio" className="header">
        <img src="/foto.jpg" alt={t.name} className="profile-img" />
        <h1>{t.name}</h1>
        <p className="subtitle">{t.title}</p>
        <p className="contact">
          {t.location} · <a href="mailto:sofiiav@icloud.com">sofiiav@icloud.com</a> · +34 637 62 87 14
        </p>
      </header>

      {/* Sobre mí */}
      <section className="about">
        <h2>{t.aboutTitle}</h2>
        <p>{t.about}</p>
      </section>

      {/* Proyectos */}
      <section id="projects" className="projects">
        <h2>{t.projects}</h2>
        <p>{t.projectsText}</p>
      </section>

      <footer className="footer">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

export default App;
