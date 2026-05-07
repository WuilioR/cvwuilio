"use client";

import React, { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "Hogarín",
        description: "A comprehensive household financial management app that streamlines expense tracking, automatic bill splitting, and collective savings pools. Real-time balance updates with a clean, intuitive interface.",
        tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
        url: "https://hogarin.vercel.app/",
        displayUrl: "hogarin.vercel.app"
    },
    {
        title: "FastURL",
        description: "A high-performance URL shortener built to handle massive traffic with precision. Featuring real-time analytics and a premium management dashboard.",
        tech: ["Go", "Supabase", "Next.js", "TypeScript"],
        url: "https://fasturl.online/",
        displayUrl: "fasturl.online"
    },
    {
        title: "Albion Die",
        description: "A custom-built landing page for a Minecraft server, prioritizing performance and community-focused interface. Designed for immersion and speed.",
        tech: ["HTML", "CSS", "Vercel"],
        url: "https://albiondieserver.vercel.app/",
        displayUrl: "albiondieserver.vercel.app"
    },
    {
        title: "Library System Core",
        description: "High-performance C++ engine for library management, utilizing complex dynamic data structures and manual memory management for extreme efficiency.",
        tech: ["C++", "Data Structures", "Algorithms", "Performance"],
        url: "https://github.com/WuilioR/bibliotecaproyecto",
        displayUrl: "github.com/WuilioR/library-core"
    }
];

export default function ProjectsGrid() {
    const containerRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Section title animation
            gsap.from(".projects-title", {
                opacity: 0,
                y: 30,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".projects-title",
                    start: "top 80%",
                },
            });

            const projectItems = gsap.utils.toArray(".project-item");

            projectItems.forEach((item: any) => {
                const info = item.querySelector(".project-info");
                const preview = item.querySelector(".project-preview");

                // Reveal information
                gsap.from(info.children, {
                    x: -50,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 80%",
                    },
                });

                // Reveal preview
                gsap.from(preview, {
                    scale: 0.9,
                    opacity: 0,
                    duration: 1.5,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 70%",
                    },
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="projects" ref={containerRef} className="w-full py-32 space-y-64 px-6 lg:px-24 overflow-hidden flex flex-col items-center">
            <motion.h2
                className="projects-title text-5xl md:text-7xl font-semibold text-[#202124] tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                Selected <span className="text-[#1a73e8]">Projects</span>
            </motion.h2>
            {projects.map((project, idx) => (
                <div key={project.title} className="project-item max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] items-center gap-16 lg:gap-32 min-h-[60vh]">
                    {/* Left: Info */}
                    <div className="project-info space-y-8 flex flex-col items-start text-left max-w-lg">
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#202124]">
                                {project.title}
                            </h1>
                            <p className="text-lg md:text-xl text-[#5f6368] leading-relaxed font-normal max-w-sm">
                                {project.description}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-4 py-1.5 bg-[#f8f9fa] border border-[#dadce0] rounded-full text-[13px] font-medium text-[#3c4043]"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <motion.a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ x: 8 }}
                            className="inline-flex items-center gap-3 group pt-4"
                        >
                            <span className="text-[16px] font-semibold text-[#1a73e8] hover:text-[#174ea6] transition-colors">
                                Explore Live Project
                            </span>
                            <div className="w-8 h-8 rounded-full border border-[#dadce0] flex items-center justify-center group-hover:bg-[#1a73e8] group-hover:text-white transition-all text-[#1a73e8]">
                                →
                            </div>
                        </motion.a>
                    </div>

                    {/* Right: Preview */}
                    <div className="project-preview relative group flex justify-center lg:justify-end w-full">
                        <motion.div
                            whileHover={{ y: -12, scale: 1.01 }}
                            transition={{ type: "spring", stiffness: 200, damping: 25 }}
                            className="relative z-10 block cursor-pointer w-full max-w-[900px]"
                            onClick={() => window.open(project.url, "_blank")}
                        >
                            {/* Browser Frame */}
                            <div className="bg-white rounded-[32px] overflow-hidden border border-[#dadce0] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] transition-all group-hover:shadow-[0_60px_120px_-20px_rgba(0,0,0,0.12)] w-full aspect-[16/10]">
                                {/* Header */}
                                <div className="bg-[#f8f9fa] border-b border-[#dadce0] px-6 py-4 flex items-center gap-3">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-[#fa5252]/10 border border-[#fa5252]/20" />
                                        <div className="w-3 h-3 rounded-full bg-[#fab005]/10 border border-[#fab005]/20" />
                                        <div className="w-3 h-3 rounded-full bg-[#40c057]/10 border border-[#40c057]/20" />
                                    </div>
                                    <div className="mx-auto bg-white border border-[#dadce0] px-6 py-1.5 rounded-full text-[11px] text-[#5f6368] font-medium tracking-tight">
                                        {project.displayUrl}
                                    </div>
                                </div>

                                {/* Visual representation */}
                                <div className="h-full bg-white relative overflow-hidden">
                                    {project.title === "Hogarín" && (
                                        <div className="absolute inset-0 bg-[#f8f9fa] group-hover:scale-105 transition-transform duration-700">
                                            <img
                                                src="/previews/hogarin.png"
                                                alt="Hogarín Preview"
                                                className="w-full h-full object-cover object-top"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#f8f9fa]/20 to-transparent" />
                                        </div>
                                    )}

                                    {project.title === "FastURL" && (
                                        <div className="absolute inset-0 bg-[#f8f9fa] group-hover:scale-105 transition-transform duration-700">
                                            <img
                                                src="/previews/fasturl.png"
                                                alt="FastURL Preview"
                                                className="w-full h-full object-cover object-top"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#f8f9fa]/20 to-transparent" />
                                        </div>
                                    )}

                                    {project.title === "Albion Die" && (
                                        <div className="absolute inset-0 bg-[#0f172a] group-hover:scale-105 transition-transform duration-700">
                                            <img
                                                src="/previews/albiondie.png"
                                                alt="Albion Die Preview"
                                                className="w-full h-full object-cover object-top"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/40 to-transparent" />
                                        </div>
                                    )}

                                    {project.title === "Library System Core" && (
                                        <div className="absolute inset-0 bg-[#0f172a] group-hover:scale-105 transition-transform duration-700">
                                            <img
                                                src="/previews/biblioteca.jpg"
                                                alt="Library System Preview"
                                                className="w-full h-full object-cover object-top"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/40 to-transparent" />
                                        </div>
                                    )}

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-transparent group-hover:bg-[#1a73e8]/5 transition-colors pointer-events-none" />
                                </div>
                            </div>

                            {/* Background Glow */}
                            <div className="absolute -inset-10 bg-gradient-to-tr from-[#1a73e8]/10 to-transparent blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                        </motion.div>
                    </div>
                </div>
            ))}
        </section>
    );
}
