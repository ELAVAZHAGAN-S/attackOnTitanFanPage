"use client"

import { useRef } from "react"
import SpoilerPopup from "./SpoilerPopup"
import Animation from "./Animation"
import TitanComparison from "./TitanComparison"
import CharacterSection from "./CharacterSection"
import CinematicScenes from "./CinematicScenes"
import CharacterAnimations from "./CharacterAnimations"
import CharacterHero from "./CharacterHero"
import CharacterHeroAnimation from "./CharacterHeroAnimation"

export default function Home() {
  const cinematicRef = useRef<HTMLDivElement>(null)
  const characterRef = useRef<HTMLDivElement>(null)
  const titanRef = useRef<HTMLDivElement>(null)

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <SpoilerPopup />
      <main>
        <nav className="navbar">
          <img onClick={() => scrollToSection(cinematicRef)} src="/aot/logo.png" alt="AOT Logo" className="logo" />
          <ul>
            <li onClick={() => scrollToSection(cinematicRef)}>Home</li>
            <li onClick={() => scrollToSection(characterRef)}>Characters</li>
            <li onClick={() => scrollToSection(titanRef)}>Titans</li>
          </ul>
        </nav>

        <div ref={cinematicRef}>
          <CinematicScenes />
        </div>

        <div ref={characterRef}>
          <CharacterHero />
          <CharacterHeroAnimation />
          <CharacterSection />
          <CharacterAnimations />
        </div>

        <div ref={titanRef}>
          <TitanComparison />
        </div>

        <Animation />
        <footer className="footer">
          <div className="footer-container">
            <div className="footer-top">
              <div className="footer-brand">
                <h2>ATTACK ON TITAN</h2>

                <p>
                  Dedicated to the soldiers who
                  sacrificed everything for humanity.
                  <span>To make your dreams come true, feel free to reach out to me.</span>
                </p>

                <a href="https://elavazhagan-portfolio.netlify.app" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-person-circle"></i>
                </a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=elavazhagan2007@gmail.com" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-envelope-at"></i>
                </a>
              </div>

              <ul className="footer-links">
                <li style={{ fontWeight: 700, fontSize: "24px" }}>Explore</li>
                <li onClick={() => scrollToSection(cinematicRef)} style={{ cursor: "pointer" }}>Home</li>
                <li onClick={() => scrollToSection(characterRef)} style={{ cursor: "pointer" }}>Characters</li>
                <li onClick={() => scrollToSection(titanRef)} style={{ cursor: "pointer" }}>Titans</li>
              </ul>

              <div className="footer-tech">
                <h3>Built With</h3>

                <span>Next.js</span>
                <span>TypeScript</span>
                <span>GSAP</span>
                <span>Tailwind CSS</span>
              </div>
            </div>

            <div className="footer-divider" />
            <div className="footer-bottom">
              <span>
                © {new Date().getFullYear()} Elavazhagan. All Rights Reserved.
              </span>
              <div className="footer-quote">
                ⚔ SHINZOU WO SASAGEYO ⚔
              </div>
              <span>
                Attack on Titan Fan Project
              </span>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}