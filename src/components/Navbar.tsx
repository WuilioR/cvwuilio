"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <AnimatePresence>
            <motion.nav
                variants={{
                    visible: { y: 0, opacity: 1 },
                    hidden: { y: "-100%", opacity: 0 },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="fixed top-2 left-0 w-full z-[1000] flex justify-center gap-10 pt-24"
            >
                <a href="#" className="text-[15px] font-medium text-[#3c4043] hover:text-accent transition-colors whitespace-nowrap">
                    Home
                </a>
                <a href="#projects" className="text-[15px] font-medium text-[#3c4043] hover:text-accent transition-colors whitespace-nowrap">
                    Projects
                </a>
                <a href="#contact" className="text-[15px] font-medium text-[#3c4043] hover:text-accent transition-colors whitespace-nowrap">
                    Contact
                </a>
            </motion.nav>
        </AnimatePresence>
    );
}
