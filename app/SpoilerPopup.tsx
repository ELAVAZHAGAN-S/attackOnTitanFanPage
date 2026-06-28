"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"

export default function SpoilerPopup() {
    const [open, setOpen] = useState(false)
    const [notWatched, setNotWatched] = useState(false)
    const overlayRef = useRef<HTMLDivElement>(null)
    const badgeRef = useRef<HTMLSpanElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)
    const descRef = useRef<HTMLParagraphElement>(null)
    const buttonRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const verified = sessionStorage.getItem("aot-verified")
        if (verified) return
        setOpen(true)
        document.body.style.overflow = "hidden"
    }, [])

    useLayoutEffect(() => {
        if (!open) return
        gsap.set([
            badgeRef.current,
            titleRef.current,
            descRef.current,
            buttonRef.current
        ], {
            autoAlpha: 0
        })
        requestAnimationFrame(startIntro)
    }, [open])

    const startIntro = () => {
        const tl = gsap.timeline({
            defaults: {
                ease: "power4.out"
            }
        })

        tl.to(
            {},
            {
                duration: .5
            }
        )

        tl.fromTo(
            badgeRef.current,
            {
                y: 20
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: .35
            }
        )

        tl.fromTo(
            titleRef.current,
            {
                y: 50,
                clipPath: "inset(100% 0 0 0)"
            },
            {
                autoAlpha: 1,
                y: 0,
                clipPath: "inset(0% 0 0 0)",
                duration: .7
            }
        )

        tl.fromTo(
            descRef.current,
            {
                y: 30
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: .5
            }
        )

        tl.fromTo(
            buttonRef.current,
            {
                y: 25
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: .45
            }
        )

    }
    const verify = () => {
        sessionStorage.setItem("aot-verified", "true")
        const tl = gsap.timeline({
            onComplete() {
                document.body.style.overflow = "auto"
                setOpen(false)
            }
        })

        tl.to(
            [
                badgeRef.current,
                titleRef.current,
                descRef.current,
                buttonRef.current
            ],
            {
                autoAlpha: 0,
                y: 20,
                stagger: .05,
                duration: .3
            }
        )

        tl.to(
            overlayRef.current,
            {
                opacity: 0,
                duration: .5
            },
            "-=.25"
        )

    }

    if (!open) return null

    return (
        <div
            ref={overlayRef}
            className="spoiler-overlay text-center"
        >
            <div className="spoiler-smoke"></div>
            <div className="spoiler-noise"></div>
            <img
                src="/aot/scout.png"
                alt=""
                className="intro-logo"
            />
            <div
                className="spoiler-card"
            >
                <>
                    <div className="warning-light"></div>
                    <span
                        ref={badgeRef}
                        className="spoiler-badge"
                    >
                        SPOILER WARNING
                    </span>
                    {!notWatched ? (
                        <>
                            <h2
                                ref={titleRef}
                                className="spoiler-title"
                            >
                                HAVE YOU ALREADY WATCHED
                                ATTACK ON TITAN?
                            </h2>
                            <p
                                ref={descRef}
                                className="spoiler-text"
                            >
                                This fan project contains
                                major spoilers from every
                                season of Attack on Titan.
                                Continue only if you've
                                already watched the anime.
                            </p>
                            <div
                                ref={buttonRef}
                                className="spoiler-buttons"
                            >
                                <button
                                    className="accept-btn"
                                    onClick={verify}
                                >
                                    YES, I HAVE
                                </button>
                                <button
                                    className="decline-btn"
                                    onClick={() => setNotWatched(true)}
                                >
                                    NOT YET
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <h2
                                className="spoiler-title"
                            >
                                PLEASE WATCH
                                <br />
                                THE ANIME FIRST
                            </h2>
                            <p
                                className="spoiler-text"
                            >
                                This experience contains
                                major spoilers.
                                Please finish the anime
                                before continuing.
                            </p>
                            <div className="spoiler-buttons">
                                <button
                                    className="accept-btn"
                                    onClick={() =>
                                        window.open(
                                            "https://www.youtube.com/results?search_query=Attack+on+Titan+Official+Trailer",
                                            "_blank"
                                        )
                                    }
                                >
                                    WATCH TRAILER
                                </button>
                            </div>
                        </>
                    )}
                </>
            </div>
        </div>
    )
}