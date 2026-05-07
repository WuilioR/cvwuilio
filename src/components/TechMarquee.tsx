"use client";

import React from "react";
import { motion } from "framer-motion";

const technologies = [
    { name: "Go", symbol: "Go" },
    { name: "Next.js", symbol: "Next" },
    { name: "TypeScript", symbol: "TS" },
    { name: "C++", symbol: "C++" },
    { name: "PostgreSQL", symbol: "PG" },
    { name: "Framer Motion", symbol: "FM" },
    { name: "GSAP", symbol: "G" },
    { name: "React", symbol: "R" },
    { name: "Tailwind", symbol: "TW" },
    { name: "Prisma", symbol: "Pr" },
    { name: "Node.js", symbol: "Node" },
    { name: "Python", symbol: "Py" },
];

export default function TechMarquee() {
    const [duration, setDuration] = React.useState(30);
    const [direction, setDirection] = React.useState(-1); // -1 for left, 1 for right

    return (
        <div className="py-12 glass border-y border-black/5 overflow-hidden relative group">
            {/* Speed/Direction Controls */}
            <div className="absolute inset-y-0 left-4 z-20 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                    onMouseEnter={() => { setDuration(10); setDirection(1); }}
                    onMouseLeave={() => { setDuration(30); }}
                    className="p-4 glass rounded-2xl border-black/5 hover:bg-accent/10 hover:border-accent/20 transition-all group/btn"
                >
                    <svg className="w-6 h-6 text-foreground/40 group-hover/btn:text-accent transition-colors rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            <div className="absolute inset-y-0 right-4 z-20 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                    onMouseEnter={() => { setDuration(10); setDirection(-1); }}
                    onMouseLeave={() => { setDuration(30); }}
                    className="p-4 glass rounded-2xl border-black/5 hover:bg-accent/10 hover:border-accent/20 transition-all group/btn"
                >
                    <svg className="w-6 h-6 text-foreground/40 group-hover/btn:text-accent transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            <motion.div
                className="flex whitespace-nowrap"
                animate={{
                    x: direction === -1 ? [0, -1000] : [-1000, 0],
                }}
                transition={{
                    duration: duration,
                    repeat: Infinity,
                    ease: "linear",
                }}
            >
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex gap-16 items-center px-8">
                        {technologies.map((tech) => (
                            <div
                                key={tech.name}
                                className="flex items-center gap-4 text-5xl md:text-8xl font-black text-foreground/[0.02] transition-all duration-700 cursor-default px-4 hover:scale-105"
                                style={{
                                    WebkitTextStroke: "1px rgba(0, 0, 0, 0.1)",
                                }}
                            >
                                <span className="uppercase tracking-tighter hover:text-accent transition-colors">
                                    {tech.name}
                                </span>
                            </div>
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
