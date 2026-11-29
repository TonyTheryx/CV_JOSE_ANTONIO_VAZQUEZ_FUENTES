import { FaArrowDown, FaCube, FaEnvelope, FaInstagram, FaPalette } from "react-icons/fa";
import BunnyImage from "./Images/Bunny.png";

const jumpTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function HeroSection() {
  return (
    <section className="home-hero grid-cols-2" aria-labelledby="home-title">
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

      <div className="home-nav-row">
        <nav className="home-pill-nav" aria-label="Homepage sections">
          <button type="button" onClick={() => jumpTo("home-title")}>Home</button>
          <button type="button" onClick={() => jumpTo("portfolio")}>About</button>
          <button type="button" onClick={() => jumpTo("portfolio")}>Portfolio</button>
        </nav>
        <div className="home-player" aria-label="A little music player decoration">
          <span>currently creating</span>
          <span className="home-player-controls" aria-hidden="true">◀ ▮▮ ▶</span>
        </div>
      </div>

      <div className="home-section-ribbon">
        <span aria-hidden="true">▥▥▥</span>
        <span>Welcome to my creative space</span>
        <span className="home-ribbon-star" aria-hidden="true">✧</span>
      </div>

      <div className="home-intro-card">
        <aside className="home-profile-column">
          <div className="home-avatar-frame">
            <img src={BunnyImage} alt="A blue bunny character illustration" />
          </div>
          <div className="home-name-badge"><FaPalette aria-hidden="true" /> Multi-disciplinary creator</div>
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
          <div className="home-quick-links" aria-label="Explore my work">
            <button type="button" onClick={() => jumpTo("portfolio")} aria-label="Explore portfolio"><FaCube /></button>
            <button type="button" onClick={() => jumpTo("disciplines")} aria-label="Explore disciplines"><FaPalette /></button>
            <a href="https://www.instagram.com/tonytheryx/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="mailto:TonyTheryx@gmail.com" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>
      </div>

      <button className="home-scroll-hint" type="button" onClick={() => jumpTo("portfolio")}>
        Explore the portfolio <FaArrowDown aria-hidden="true" />
      </button>
    </section>
  );
}
