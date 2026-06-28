'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SCENES = [
    { id: 'scene1', src: '/aot/scene1.jpg', label: 'Wall Maria Aerial' },
    { id: 'scene2', src: '/aot/scene2.jpg', label: 'Inside Wall City' },
    { id: 'scene3', src: '/aot/scene3.jpg', label: 'Colossal Titan' },
    { id: 'scene4', src: '/aot/scene4.jpg', label: 'Eren vs Colossal' },
    { id: 'scene5', src: '/aot/scene5.jpg', label: 'Survey Corps' },
];

export default function CinematicScenes() {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const shakeRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
    const rafRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        let W = (canvas.width = window.innerWidth);
        let H = (canvas.height = window.innerHeight);

        const resize = () => {
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        const particles = Array.from({ length: 180 }, (_, i) => ({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * (i < 120 ? 1.5 : 4) + 0.5,
            vx: (Math.random() - 0.5) * 0.3,
            vy: -(Math.random() * (i < 120 ? 0.4 : 1.2) + 0.1),
            alpha: Math.random() * 0.5 + 0.1,
            isSteam: i >= 120,
        }));

        let frameId: number;
        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            for (const p of particles) {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.isSteam
                    ? `rgba(255,240,220,${p.alpha * 0.35})`
                    : `rgba(210,200,185,${p.alpha})`;
                ctx.fill();
                p.x += p.vx;
                p.y += p.vy;
                if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
                if (p.x < -10) p.x = W + 10;
                if (p.x > W + 10) p.x = -10;
            }
            frameId = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const wrap = wrapRef.current;
            if (!wrap) return;
            const overlay = wrap.querySelector<HTMLElement>('.cin-overlay');
            const scene = (n: number) =>
                wrap.querySelector<HTMLElement>(`.cin-scene[data-scene="${n}"]`);
            const img = (n: number) =>
                wrap.querySelector<HTMLElement>(`.cin-scene[data-scene="${n}"] .cin-img`);
            const vignette = (n: number) =>
                wrap.querySelector<HTMLElement>(`.cin-scene[data-scene="${n}"] .cin-vignette`);

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: wrap,
                    start: 'top top',
                    end: '+=4000',
                    pin: true,
                    scrub: 1.4,
                    anticipatePin: 1
                },
                defaults: { ease: 'none' },
            });
            tl.addLabel('s1', 0);
            tl.fromTo(
                img(1),
                { scale: 1, x: 0, y: 0, filter: 'brightness(0.55) saturate(0.7)' },
                { scale: 1.18, x: -20, y: 10, filter: 'brightness(0.65) saturate(0.8)', duration: 20 },
                's1'
            );
            tl.to(scene(1), { opacity: 0, duration: 5 }, 's1+=15');
            tl.fromTo(scene(2), { opacity: 0 }, { opacity: 1, duration: 5 }, 's1+=15');
            tl.addLabel('s2', 20);
            tl.addLabel('s2', 20);

            tl.fromTo(
                ".scene2-caption .reveal-line",
                {
                    y: 100,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 2
                },
                "s2+=2"
            );

            tl.fromTo(
                ".scene2-caption .reveal-line-2",
                {
                    y: 100,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 2
                },
                "s2+=3"
            );

            tl.fromTo(
                ".scene2-caption .reveal-line-3",
                {
                    y: 100,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 2
                },
                "s2+=4"
            );

            tl.fromTo(
                img(2),
                { scale: 1, y: 0, filter: 'brightness(0.5) saturate(0.6)' },
                { scale: 1.22, y: -30, filter: 'brightness(0.6) saturate(0.75)', duration: 20 },
                's2'
            );
            tl.fromTo(
                img(2),
                { scale: 1, y: 0, filter: 'brightness(0.5) saturate(0.6)' },
                { scale: 1.22, y: -30, filter: 'brightness(0.6) saturate(0.75)', duration: 20 },
                's2'
            );
            tl.fromTo(
                wrap.querySelector('.cin-scene[data-scene="2"] .cin-fog'),
                { opacity: 0 },
                { opacity: 0.55, duration: 12 },
                's2'
            );
            tl.fromTo(
                wrap.querySelector('.cin-scene[data-scene="2"] .cin-rays'),
                { opacity: 0, x: -60 },
                { opacity: 0.4, x: 0, duration: 14 },
                's2+4'
            );
            tl.to(scene(2), { opacity: 0, duration: 5 }, 's2+=15');
            tl.fromTo(scene(3), { opacity: 0 }, { opacity: 1, duration: 5 }, 's2+=15');
            tl.addLabel('s3', 40);
            tl.fromTo(
                ".scene3-caption .reveal-line",
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 2 },
                "s3+=2"
            );

            tl.fromTo(
                ".scene3-caption .reveal-line-2",
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 2 },
                "s3+=3"
            );

            tl.fromTo(
                ".scene3-caption .reveal-line-3",
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 2 },
                "s3+=4"
            );

            tl.fromTo(
                ".scene3-caption .reveal-line-4",
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 2 },
                "s3+=5"
            );
            tl.fromTo(
                img(3),
                { scale: 1.05, y: 80, filter: 'brightness(0.4) saturate(0.5)' },
                { scale: 1.2, y: -40, filter: 'brightness(0.55) saturate(0.7)', duration: 20 },
                's3'
            );
            tl.to(
                img(3),
                { filter: 'brightness(0.9) saturate(1.1)', duration: 1.5 },
                's3+=8'
            );
            tl.to(
                img(3),
                { filter: 'brightness(0.55) saturate(0.7)', duration: 3 },
                's3+=9.5'
            );
            tl.fromTo(
                vignette(3),
                { opacity: 0 },
                { opacity: 0.7, duration: 3, yoyo: true, repeat: 1 },
                's3+=7.5'
            );
            tl.to(scene(3), { opacity: 0, duration: 5 }, 's3+=15');
            tl.fromTo(scene(4), { opacity: 0 }, { opacity: 1, duration: 5 }, 's3+=15');
            tl.addLabel('s4', 60);
            tl.fromTo(
                ".scene4-caption .reveal-line",
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 2 },
                "s4+=2"
            );

            tl.fromTo(
                ".scene4-caption .reveal-line-2",
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 2 },
                "s4+=3"
            );

            tl.fromTo(
                ".scene4-caption .reveal-line-3",
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 2 },
                "s4+=4"
            );

            tl.fromTo(
                ".scene4-caption .reveal-line-4",
                { y: 120, opacity: 0 },
                { y: 0, opacity: 1, duration: 2 },
                "s4+=5"
            );
            tl.fromTo(
                img(4),
                { scale: 1, filter: 'brightness(0.45) saturate(0.6) contrast(1.1)' },
                { scale: 1.25, filter: 'brightness(0.65) saturate(1.0) contrast(1.15)', duration: 20 },
                's4'
            );
            tl.fromTo(
                wrap.querySelector('.cin-scene[data-scene="4"] .cin-fire'),
                { opacity: 0 },
                { opacity: 0.45, duration: 10 },
                's4+2'
            );
            tl.to(scene(4), { opacity: 0, duration: 5 }, 's4+=15');
            tl.fromTo(scene(5), { opacity: 0 }, { opacity: 1, duration: 5 }, 's4+=15');
            tl.addLabel('s5', 80);
            tl.fromTo(
                ".cin-cta",
                {
                    opacity: 0,
                    y: 80
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 6,
                    ease: "power3.out"
                },
                "s5+=14"
            );
            tl.fromTo(
                img(5),
                { scale: 1, filter: 'brightness(0.5) saturate(0.7) sepia(0.25)' },
                { scale: 1.14, filter: 'brightness(0.72) saturate(1.1) sepia(0.15)', duration: 20 },
                's5'
            );
            tl.fromTo(
                wrap.querySelector('.cin-scene[data-scene="5"] .cin-gold'),
                { opacity: 0 },
                { opacity: 0.28, duration: 12 },
                's5'
            );
            tl.fromTo(
                wrap.querySelector('.cin-logo'),
                {
                    opacity: 0,
                    y: 40,
                    scale: 0.8,
                    filter: 'drop-shadow(0 0 0px rgba(200,160,80,0))',
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: 'drop-shadow(0 0 28px rgba(200,160,80,0.9))',
                    duration: 8,
                    ease: 'power2.out',
                },
                's5+=10'
            );
        }, wrapRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        let shakeTween: gsap.core.Tween | null = null;

        const trigger = ScrollTrigger.create({
            trigger: wrapRef.current,
            start: 'top+=240% top',
            end: 'top+=260% top',
            onEnter: () => {
                const el = wrapRef.current?.querySelector<HTMLElement>('.cin-shake-target');
                if (!el) return;
                shakeTween = gsap.to(el, {
                    x: () => (Math.random() - 0.5) * 14,
                    y: () => (Math.random() - 0.5) * 10,
                    duration: 0.07,
                    repeat: 22,
                    yoyo: true,
                    ease: 'rough({ strength: 4, points: 20, randomize: true })',
                    onComplete: () => gsap.set(el, { x: 0, y: 0 }),
                });
            },
            onLeaveBack: () => shakeTween?.kill(),
        });

        return () => trigger.kill();
    }, []);

    return (
        <div
            ref={wrapRef}
            className="cin-wrap relative w-full h-screen"
        >
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-20 pointer-events-none"
                style={{ mixBlendMode: 'screen' }}
            />
            <div className="cin-overlay absolute inset-0 z-10 pointer-events-none bg-black/10" />
            <div className="cin-shake-target w-full h-full absolute inset-0 z-0">
                <div className="cin-scene absolute inset-0" data-scene="1">
                    <div
                        className="cin-img w-full h-full object-cover absolute inset-0"
                        style={{
                            backgroundImage: `url('/aot/scene1.jpg')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            willChange: 'transform, filter',
                        }}
                    />
                    <div className="cin-vignette absolute inset-0 pointer-events-none"
                        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)' }}
                    />
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
                        <p className="mb-5 text-xs font-bold tracking-[1em] text-white/60">
                            YEAR 845
                        </p>
                        <h1 className="text-[clamp(1rem,12vw,5rem)] uppercase tracking-[0.18em] text-white" style={{ fontFamily: "var(--font-bebas)" }}>
                            SHIGANSHINA
                        </h1>
                        <div className="h-0.5 w-80 bg-linear-to-r from-transparent via-white to-transparent transform -translate-y-3" />
                        <p className="text-sm tracking-[0.8em] text-amber-300/90">
                            OUTER WALL MARIA
                        </p>
                    </div>
                </div>
                <div className="cin-scene absolute inset-0 opacity-0" data-scene="2">
                    <div
                        className="cin-img w-full h-full object-cover absolute inset-0"
                        style={{
                            backgroundImage: `url('/aot/scene2.jpg')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            willChange: 'transform, filter',
                        }}
                    />
                    <div
                        className="cin-fog absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                            background: 'linear-gradient(to top, rgba(180,200,210,0.45) 0%, transparent 60%)',
                            willChange: 'opacity',
                        }}
                    />
                    <div
                        className="cin-rays absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                            background:
                                'repeating-linear-gradient(100deg, rgba(255,240,200,0.07) 0px, transparent 120px)',
                            willChange: 'opacity, transform',
                        }}
                    />
                    <div className="cin-vignette absolute inset-0 pointer-events-none"
                        style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.88) 100%)' }}
                    />
                    <div className="scene2-caption absolute bottom-24 right-24 z-20 max-w-xl text-right">

                        <div className="overflow-hidden">
                            <h2
                                className="reveal-line text-[clamp(1rem,12vw,5rem)] leading-[0.9] text-white"
                                style={{ fontFamily: "var(--font-bebas)" }}
                            >
                                THE FALL OF SHIGANSHINA
                            </h2>
                        </div>

                        <div className="my-5 ml-auto h-px w-24 bg-red-500/70" />

                        <div className="overflow-hidden">
                            <p className="reveal-line-2 text-sm tracking-[0.5em] text-white/70 uppercase">
                                A SINGLE KICK
                            </p>
                        </div>

                        <div className="overflow-hidden">
                            <p className="reveal-line-3 mt-2 text-lg tracking-[0.2em] text-white">
                                CHANGED HUMAN HISTORY
                            </p>
                        </div>

                    </div>
                </div>
                <div className="cin-scene absolute inset-0 opacity-0" data-scene="3">
                    <div
                        className="cin-img w-full h-full object-cover absolute inset-0"
                        style={{
                            backgroundImage: `url('/aot/scene3.jpg')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center top',
                            willChange: 'transform, filter',
                        }}
                    />
                    <div
                        className="cin-vignette absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                            background: 'radial-gradient(ellipse at center, transparent 30%, rgba(120,10,10,0.75) 100%)',
                            willChange: 'opacity',
                        }}
                    />
                    <div className="absolute inset-0 pointer-events-none"
                        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)' }}
                    />
                    <div className="scene3-caption absolute bottom-24 right-24 z-20 max-w-xl text-right">

                        <div className="overflow-hidden">
                            <p className="reveal-line text-xs tracking-[0.7em] text-red-400/80 uppercase">
                                TITAN ENCOUNTER
                            </p>
                        </div>

                        <div className="overflow-hidden">
                            <h2
                                className="reveal-line-2 mt-3 text-[clamp(1rem,12vw,5rem)] leading-[0.9] text-white"
                                style={{ fontFamily: "var(--font-bebas)" }}
                            >
                                AN IMPOSSIBLE
                                <br />
                                ENEMY
                            </h2>
                        </div>

                        <div className="my-5 ml-auto h-px w-24 bg-red-500/70" />

                        <div className="overflow-hidden">
                            <p className="reveal-line-3 text-sm tracking-[0.4em] text-white/70 uppercase">
                                75 YEARS OF PEACE
                            </p>
                        </div>

                        <div className="overflow-hidden">
                            <p className="reveal-line-4 mt-2 text-lg tracking-[0.2em] text-white">
                                ENDED IN AN INSTANT
                            </p>
                        </div>

                    </div>
                </div>
                <div className="cin-scene absolute inset-0 opacity-0" data-scene="4">
                    <div
                        className="cin-img w-full h-full object-cover absolute inset-0"
                        style={{
                            backgroundImage: `url('/aot/scene4.jpg')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            willChange: 'transform, filter',
                        }}
                    />
                    <div
                        className="cin-fire absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                            background:
                                'radial-gradient(ellipse at 50% 80%, rgba(200,80,10,0.55) 0%, transparent 65%)',
                            willChange: 'opacity',
                        }}
                    />
                    <div className="cin-vignette absolute inset-0 pointer-events-none"
                        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)' }}
                    />
                    <div className="scene4-caption absolute bottom-24 left-20 z-20 max-w-xl">

                        <div className="overflow-hidden">
                            <p className="reveal-line text-xs tracking-[0.7em] text-amber-300/80 uppercase">
                                THE SEARCH <br /> FOR FREEDOM
                            </p>
                        </div>

                        <div className="overflow-hidden">
                            <h2
                                className="reveal-line-2 mt-3 text-[clamp(1rem,12vw,5rem)] leading-[0.9] text-white"
                                style={{ fontFamily: "var(--font-bebas)" }}
                            >
                                A WORLD
                                <br />
                                UNKNOWN
                            </h2>
                        </div>

                        <div className="my-5 h-px w-24 bg-amber-400/70" />

                        <div className="overflow-hidden">
                            <p className="reveal-line-3 text-sm tracking-[0.4em] text-white/70 uppercase">
                                A FREEDOM UNSEEN
                            </p>
                        </div>

                        <div className="overflow-hidden">
                            <p className="reveal-line-4 mt-2 text-lg tracking-[0.2em] text-white">
                                A JOURNEY BEGINS
                            </p>
                        </div>

                    </div>
                </div>
                <div className="cin-scene absolute inset-0 opacity-0" data-scene="5">
                    <div
                        className="cin-img w-full h-full object-cover absolute inset-0"
                        style={{
                            backgroundImage: `url('/aot/scene5.jpg')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center top',
                            willChange: 'transform, filter',
                        }}
                    />
                    <div
                        className="cin-gold absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                            background: 'linear-gradient(160deg, rgba(180,130,40,0.35) 0%, rgba(80,40,10,0.4) 100%)',
                            mixBlendMode: 'color',
                            willChange: 'opacity',
                        }}
                    />
                    <div className="cin-vignette absolute inset-0 pointer-events-none"
                        style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.9) 100%)' }}
                    />
                </div>
            </div>
            <div
                className="cin-logo absolute top-[5%] left-1/2 z-30 pointer-events-none opacity-0"
                style={{
                    transform: 'translateX(-50%)',
                    willChange: 'transform, opacity, filter'
                }}
            >
                <img
                    src="/aot/logo.png"
                    alt="Attack on Titan"
                    className="w-[min(520px,85vw)] h-auto select-none"
                    draggable={false}
                />
            </div>
            <div className="cin-cta absolute bottom-[10%] left-1/2 z-30 -translate-x-1/2 opacity-0">
                <p
                    className="mb-4 transform translate-x-[20%] text-center text-sm tracking-[0.45em] uppercase"
                    style={{
                        fontFamily: "var(--font-bebas)",
                        background: "#000",
                        width: "fit-content",
                        textShadow: "0 2px 10px rgba(0,0,0,.9)"
                    }}
                >
                    AGAIN WATCH THIS MASTERPIECE
                </p>

                <div className="flex gap-4">
                    <a
                        href="https://www.youtube.com/results?search_query=Attack+on+Titan+Official+Trailer"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="trailer-btn"
                    >
                        WATCH TRAILER
                    </a>

                    <a
                        href="https://www.crunchyroll.com/series/GR751KNZY/attack-on-titan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="season-btn"
                    >
                        WATCH S1E1
                    </a>
                </div>
            </div>
        </div>
    );
}