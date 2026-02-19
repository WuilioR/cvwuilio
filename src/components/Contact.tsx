"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
    const socialLinks = [
        { name: "GitHub", url: "https://github.com/WuilioR" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/wuilio-rivero-88330b27b/" },
        { name: "Email", url: "mailto:wuiliorafael@gmail.com" },
    ];

    return (
        <section id="contact" className="w-full py-48 px-6 lg:px-24 flex flex-col items-center text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl w-full space-y-12 flex flex-col items-center"
            >
                <h2 className="text-6xl md:text-8xl font-semibold tracking-tight text-[#202124] leading-tight text-center">
                    Let's build something <span className="text-[#1a73e8]">together.</span>
                </h2>

                <p className="text-xl md:text-2xl text-[#5f6368] max-w-2xl w-full mx-auto font-normal text-center">
                    I'm always open to new opportunities, collaborations, or just a friendly chat about tech.
                </p>

                <div className="flex flex-wrap justify-center gap-4 pt-8">
                    {socialLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -5, scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center px-10 py-4 bg-white border border-[#dadce0] rounded-2xl shadow-sm hover:shadow-md hover:border-[#1a73e8]/30 transition-all group"
                        >
                            <span className="font-semibold text-[#3c4043] group-hover:text-[#1a73e8] transition-colors">
                                {link.name}
                            </span>
                        </motion.a>
                    ))}
                </div>

                <div className="pt-20">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-4xl"
                    >
                        👋
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
