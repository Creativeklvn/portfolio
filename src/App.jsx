import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaAws, FaCloud, FaDocker, FaGitAlt, FaGithub, FaInstagram, FaLinkedin, FaReact, FaXTwitter } from "react-icons/fa6";
import { FiArrowUp, FiCode, FiMenu, FiX } from "react-icons/fi";
import { SiAdobephotoshop, SiCoreldraw, SiKubernetes } from "react-icons/si";
import ContactForm from "./ContactForm";
import Services from "./Services";
import Gallery from "./Gallery";
import { contributions, projects } from "./portfolioData";
import "./App.css";

const asset = (path) => `${process.env.PUBLIC_URL || ""}/${path}`;
let aosInitialized = false;

const navigation = [
  ["projects", "Work"],
  ["open-source", "Open source"],
  ["services", "Services"],
  ["sip-and-paint", "Sip & Paint"],
  ["section-five", "About"],
  ["section-six", "Contact"],
];

const orbitIcons = [
  ["coreldraw", SiCoreldraw],
  ["aws", FaAws],
  ["kubernetes", SiKubernetes],
  ["git", FaGitAlt],
  ["docker", FaDocker],
  ["photoshop", SiAdobephotoshop],
  ["cloud", FaCloud],
  ["react", FaReact],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeMenu() {
      setMenuOpen(false);
    }

    function closeOnOutsidePress(event) {
      if (!menu.current.contains(event.target) && !menuButton.current.contains(event.target)) {
        closeMenu();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    window.addEventListener("scroll", closeMenu);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      window.removeEventListener("scroll", closeMenu);
    };
  }, [menuOpen]);

  function closeOnEscape(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <div className="shell header-inner">
        <a className="brand" href="#section-one" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><FiCode /></span>
          Kelvin Uneze
        </a>
        <button ref={menuButton} className="menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav ref={menu} id="site-nav" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const technologies = ["React", "AWS", "Kubernetes", "Docker", "Figma", "JavaScript", "Git"];

  return (
    <section className="shell hero" id="section-one">
      <div className="hero-copy">
        <p className="eyebrow">Web developer, technical writer, AWS Cloud developer & Graphic Designer</p>
        <h1>Code, cloud<br />& <em>craft.</em></h1>
        <p className="hero-description">I build websites and web applications, develop cloud solutions, write docs for open-source tools, and create visual identities.</p>
        <div className="actions">
          <a className="button primary" href="#projects">Explore my work</a>
          <a className="button secondary" href="#section-six">Get in touch</a>
        </div>
      </div>
      <div className="hero-art">
        <div className="orbit orbit-one" aria-hidden="true" />
        <div className="orbit orbit-two" aria-hidden="true" />
        <div className="portrait"><img src={asset("images/imgg.jpg")} alt="Kelvin Uneze" width="504" height="640" fetchPriority="high" /></div>
        {orbitIcons.map(([name, Icon]) => (
          <span key={name} className={`orbit-icon orbit-icon-${name}`} aria-hidden="true"><Icon /></span>
        ))}
      </div>
      <div className="hero-tools">
        <div className="hero-tools-track">
          {[false, true].map((duplicate) => (
            <ul className="hero-tools-list" key={String(duplicate)} aria-label="Featured technologies" aria-hidden={duplicate || undefined}>
              {technologies.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

const projectTypeLabels = {
  "Web apps": "Web application",
  Websites: "Website",
  Prototypes: "Figma prototype",
};

function Projects() {
  const [category, setCategory] = useState("All work");
  const visible = category === "All work" ? projects : projects.filter((project) => project.category === category);

  return (
    <section className="shell section-block" id="projects">
      <div className="section-heading split-heading">
        <h2>Selected work<span>.</span></h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {["All work", ...Object.keys(projectTypeLabels)].map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {visible.map(({ title, category: type, image, description, url }) => (
          <article className="project-card" key={title} data-aos="flip-left">
            <a className="project-image" href={url} aria-label={`Explore ${title}`}>
              <img src={asset(`images/${image}`)} alt="" loading="lazy" />
            </a>
            <div className="project-copy">
              <p className="eyebrow">{projectTypeLabels[type]}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <a className="text-link" href={url}>{type === "Prototypes" ? "View prototype" : "Visit project"}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SipAndPaint() {
  const videos = useRef(null);
  const [paused, setPaused] = useState(false);

  function togglePlayback() {
    for (const video of videos.current.querySelectorAll("video")) {
      if (paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
    setPaused(!paused);
  }

  return (
    <section className="shell section-block" id="sip-and-paint" aria-labelledby="sip-and-paint-title">
      <div className="sip-and-paint-layout">
        <div className="sip-and-paint-copy">
          <h2 id="sip-and-paint-title">Sip &amp; Paint<span>.</span></h2>
          <p>Sip &amp; Paint brings people together around a canvas. It’s a chance to slow down, experiment with colour, and make something of your own in good company. The videos capture moments from the session.</p>
          <button className="button secondary" type="button" onClick={togglePlayback} aria-controls="sip-and-paint-videos">
            {paused ? "Play videos" : "Pause videos"}
          </button>
        </div>
        <div className="sip-and-paint-videos" id="sip-and-paint-videos" ref={videos}>
          {["v1.mp4", "v2.mp4"].map((filename, index) => (
            <video
              key={filename}
              src={asset(`videos/sip-paint/${filename}`)}
              aria-label={`Sip & Paint highlight ${index + 1}`}
              autoPlay
              muted
              loop
              playsInline
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function OpenSource() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="source-section section-block" id="open-source">
      <div className="shell">
        <div className="section-heading">
          <h2>Open source<span>.</span></h2>
          <p>Documentation and developer workflows I’ve contributed upstream.</p>
        </div>
        <div className="source-list" id="contribution-list">
          {(expanded ? contributions : contributions.slice(0, 4)).map(({ project, image, description, url }) => (
            <article className="source-row" key={url}>
              <div className="source-project"><img src={asset(`images/${image}`)} alt="" loading="lazy" /><h3>{project}</h3></div>
              <p>{description}</p>
              <a className="text-link" href={url} aria-label={`${project} pull request ${url.split("/").pop()}`}>PR #{url.split("/").pop()}</a>
            </article>
          ))}
        </div>
        <button className="button secondary" type="button" aria-expanded={expanded} aria-controls="contribution-list" onClick={() => setExpanded(!expanded)}>
          {expanded ? "Show fewer contributions" : "View all contributions"}
        </button>
      </div>
    </section>
  );
}

function About() {
  const resume = asset("Kelvin-Uneze-Resume.pdf");
  return (
    <section className="shell section-block about-grid" id="section-five">
      <div className="section-heading">
        <h2>About me<span>.</span></h2>
        <p>I’m a full-stack web developer, technical writer, AWS cloud developer, and graphic designer. I build frontend interfaces and backend services, integrate APIs, and develop cloud solutions.</p>
        <p>I contribute to open-source projects, including documentation and development within the Kubernetes and KubeStellar ecosystems, helping improve technical documentation, developer resources, and community-driven initiatives. My technical interests span cloud-native technologies, Kubernetes, DevOps, Linux, containerization, distributed systems, infrastructure automation, and modern web development.</p>
        <div className="actions" id="portfolio">
          <a className="button primary" href={resume}>View résumé</a>
          <a className="button secondary" href={resume} download>Download PDF</a>
        </div>
      </div>
      <div className="toolkit" id="section-skill">
        <h3>Toolkit</h3>
        {[
          ["Web", "React · JavaScript · HTML & CSS · REST APIs"],
          ["Cloud & DevOps", "AWS · Kubernetes · Docker · Helm · GitOps · GitHub Actions"],
          ["Design", "Figma · Photoshop · Illustrator · CorelDRAW"],
        ].map(([label, tools]) => <div className="toolkit-row" key={label}><h4>{label}</h4><p>{tools}</p></div>)}
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    if (!aosInitialized) {
      AOS.init({ duration: 500, easing: "ease-in-out", offset: 120, once: true });
      aosInitialized = true;
    }

    const id = window.location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <OpenSource />
        <div className="shell section-block" id="services"><Services /></div>
        <section className="shell section-block" aria-labelledby="gallery-title">
          <div className="section-heading"><h2 id="gallery-title">Design gallery<span>.</span></h2></div>
          <Gallery />
        </section>
        <SipAndPaint />
        <About />
        <section className="contact-section" id="section-six">
          <div className="shell contact-grid">
            <div className="section-heading">
              <h2>Let’s talk<span>.</span></h2>
              <p>Have a project in mind or want to discuss an opportunity?</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="shell site-footer" id="section-seven">
        <small>© {new Date().getFullYear()} Kelvin Uneze</small>
        <div className="footer-contact">
          <a className="text-link footer-email" href="mailto:kelvinuneze@gmail.com">kelvinuneze@gmail.com</a>
          <nav className="socials" aria-label="Social media">
            <a href="https://github.com/Creativeklvn" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/kelvin-uneze-446a64144" aria-label="LinkedIn"><FaLinkedin aria-hidden="true" /></a>
            <a href="https://www.instagram.com/kelvin.uneze" aria-label="Instagram"><FaInstagram aria-hidden="true" /></a>
            <a href="https://x.com/creative_klvn" aria-label="X"><FaXTwitter aria-hidden="true" /></a>
          </nav>
        </div>
        <a href="#section-one"><FiArrowUp aria-hidden="true" /> Back to top</a>
      </footer>
    </>
  );
}
