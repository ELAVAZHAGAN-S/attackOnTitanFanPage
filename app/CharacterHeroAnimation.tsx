"use client"

import { useEffect } from "react"
import gsap from "gsap"

export default function CharacterHeroAnimation() {
  useEffect(() => {
    const hero = document.querySelector(".character-hero")

    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        const tl = gsap.timeline()

        tl.fromTo(
          ".hero-image",
          {
            y: 300,
            opacity: 0,
            scale: 1.2,
            clipPath: "inset(100% 0 0 0)"
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            clipPath: "inset(0% 0 0 0)",
            duration: 2,
            ease: "power4.out"
          }
        )

        tl.fromTo(
          ".hero-title",
          {
            y: 120,
            opacity: 0,
            clipPath: "inset(100% 0 0 0)"
          },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0% 0 0 0)",
            duration: 1.2,
            ease: "power4.out"
          },
          "-=1"
        )

        tl.fromTo(
          ".hero-subtitle",
          {
            y: 50,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
          },
          "-=0.5"
        )

        tl.fromTo(
          ".scroll-indicator",
          {
            y: 30,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
          },
          "-=0.3"
        )

        observer.disconnect()
      },
      {
        threshold: 0.8
      }
    )

    observer.observe(hero)

    return () => observer.disconnect()
  }, [])

  return null
}