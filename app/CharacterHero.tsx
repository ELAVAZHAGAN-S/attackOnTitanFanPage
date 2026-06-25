"use client"

export default function CharacterHero() {
    return (
        <section className="character-hero">
            <img
                src="/characters/aotcharacters.png"
                alt="AOT Characters"
                className="hero-image"
            />

            <div className="hero-content">
                <h1 className="hero-title">
                    CHARACTERS
                </h1>

                <p className="hero-subtitle">
                    with details
                </p>
            </div>
            <p className="scroll-indicator">
                Scroll down <br /> to explore <br /><span> | <br /> | <br /> | <br />|<br />
                <svg
                    className="scroll-arrow"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                >
                    <path
                        d="M6 9L12 15L18 9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                </span>
            </p>
        </section>
    )
}