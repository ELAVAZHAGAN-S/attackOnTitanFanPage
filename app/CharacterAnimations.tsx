"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function CharacterAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const sections =
      gsap.utils.toArray(".character-panel")

    sections.forEach((section) => {

      const image =
        (section as HTMLElement).querySelector(
          ".character-full-image"
        )

      const tl = gsap.timeline({
        scrollTrigger:{
          trigger:section as Element,
          start:"top top",
          end:"+=2500",
          pin:true,
          scrub:1
        }
      })

      tl.fromTo(
        image,
        {
          opacity:0,
          scale:.8,
          filter:"brightness(.2)"
        },
        {
          opacity:1,
          scale:1,
          filter:"brightness(1)",
          duration:3
        }
      )

      tl.to(
        image,
        {
          scale:1.08,
          duration:4
        }
      )

      tl.to(
        image,
        {
          opacity:0,
          scale:1.2,
          duration:2
        }
      )
    })

  },[])

  return null
}