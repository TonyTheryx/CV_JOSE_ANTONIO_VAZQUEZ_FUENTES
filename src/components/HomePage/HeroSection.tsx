import { useEffect, useState } from "react";
import { FaArrowDown, FaPalette } from "react-icons/fa";
import BunnyImage from "./Images/Bunny.png";

const sections = [
  { id: "home-title", label: "Home" },
  { id: "portfolio", label: "Portfolio" },
  { id: "disciplines", label: "Disciplinas" },
  { id: "technologies", label: "Tech" },
  { id: "footer", label: "Contact" },
] as const;

const jumpTo = (id: string) => {
  const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
};

function HeroBackdrop() {
  return (
    <div className="home-hero-backdrop" aria-hidden="true">
      <span className="home-hero-orbit" />
      <span className="home-hero-hex home-hero-hex--one" />
      <span className="home-hero-hex home-hero-hex--two" />
      <span className="home-hero-hex home-hero-hex--three" />
      <span className="home-hero-hex home-hero-hex--four" />
      <span className="home-hero-hex home-hero-hex--five" />
      <span className="home-hero-hex home-hero-hex--six" />
    </div>
  );
}

export default function HeroSection() {
  const [activeSection, setActiveSection] = useState<string>("home-title");

  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-10% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="grid-cols-2">
      <nav className="home-folder-tabs" aria-label="Homepage sections">
        {sections.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className="home-folder-tab"
            aria-current={activeSection === id ? "true" : undefined}
            onClick={() => {
              setActiveSection(id);
              jumpTo(id);
            }}
          >
            {label}
          </button>
        ))}
      </nav>
        
      <div className="home-folder-body right-20">
        <HeroBackdrop />

        <div className="home-folder-content">
          <div className="home-hero-banner">
            <div className="home-title-strip">
              <p className="home-eyebrow">Artist · Developer · Maker</p>
              <h1 id="home-title">Joseph TonyTheryx</h1>
            </div>
            <div className="home-banner-caption">
              <span>Creating playful things for the digital world</span>
              <span className="home-banner-mark" aria-hidden="true">✧</span>
            </div>
          </div>

          <div className="home-section-ribbon">
            <span aria-hidden="true">◘◘</span>
            <span>Welcome to my creative space</span>
            <span className="home-ribbon-star" aria-hidden="true">✧</span>
          </div>

        {/* */}
          <div className="home-intro-card">
            <aside className="home-profile-column">
              <div className="home-avatar-frame">
                <img src={BunnyImage} alt="A blue bunny character illustration" />
              </div>
              <div className="rounded-full bg-linear-to-b from-blue-50 via-blue-500 to-blue-50 text-blue-50 font-black p-2 flex items-center gap-2">
               Multi-disciplinary creator
              </div>
              <ul className="home-interest-list">
                <li>Digital art & illustration</li>
                <li>3D and game development</li>
                <li>Music and experiments</li>
              </ul>
            </aside>

            <div className="home-intro-copy">
              <p className="home-kicker">Hello, welcome in!</p>
              <h2>Making ideas feel like worlds.</h2>
              <p>
                I’m Joseph TonyTheryx, an artist and developer who loves building
                playful, nostalgic experiences. I move between code, illustration,
                3D, music, and the little details that make a project feel alive.
              </p>
              <p>
                Take a look around to find the projects I’ve made, the tools I use,
                and the creative disciplines I’m exploring.
              </p>
            </div>
          </div>

          <button className="home-scroll-hint" type="button" onClick={() => { setActiveSection("portfolio"); jumpTo("portfolio"); }}>
            Explore the portfolio <FaArrowDown aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
