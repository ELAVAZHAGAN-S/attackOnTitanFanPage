"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function Animation() {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        const cards = gsap.utils.toArray(".titan-card")

        gsap.set(cards, {
            opacity: 0,
            y: 150,
            scale: 0.9
        })

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".titan-section",
                start: "top top",
                end: "+=3500",
                pin: true,
                scrub: 1
            }
        })

        cards.forEach((card) => {
            tl.to(card as gsap.TweenTarget, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1
            })
        })

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return null
}