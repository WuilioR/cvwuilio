"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Hero() {
    const name = "Wuilio Rivero";
    const [displayName, setDisplayName] = useState("");
    const [complete, setComplete] = useState(false);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setDisplayName(name.slice(0, i));
            i++;
            if (i > name.length) {
                clearInterval(interval);
                setComplete(true);
            }
        }, 150);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="h-screen flex flex-col items-center justify-center relative px-4 overflow-hidden">
            <div className="z-10 text-center">
                <motion.h1
                    className="text-7xl md:text-9xl font-bold tracking-tighter mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {displayName}
                    <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        className="inline-block w-[6px] h-[0.8em] bg-accent ml-2 align-middle"
                    />
                </motion.h1>

                {complete && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col items-center gap-6"
                    >
                        <p className="text-2xl md:text-3xl text-foreground/50 font-medium max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-4">
                            <span className="opacity-80">Software Developer creating robust and elegant solutions.</span>
                        </p>

                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100px" }}
                            transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
                            className="h-[1px] bg-accent/20 my-4"
                        />
                    </motion.div>
                )}
            </div>

            {/* Background radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[120px] -z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-secondary/3 rounded-full blur-[160px] -z-20" />
        </section>
    );
}
