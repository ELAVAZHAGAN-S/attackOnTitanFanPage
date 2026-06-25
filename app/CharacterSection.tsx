"use client"

const characters = [
  "/characters/eren2.png",
  "/characters/mikasa1.png",
  "/characters/levi1.png",
  "/characters/armin1.png",
  "/characters/erwin2.png",
  "/characters/hange1.png",
  "/characters/annie1.png",
  "/characters/reiner2.png",
  "/characters/zeke1.png",
]

export default function CharacterSection() {
  return (
    <>
      {characters.map((img, i) => (
        <section
          key={i}
          className="character-panel"
        >
          <div className="character-inner">
            <img
              src={img}
              className="character-full-image"
            />
          </div>
        </section>
      ))}
    </>
  )
}