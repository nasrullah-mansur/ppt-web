"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ScrollToTop() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.button
                    onClick={scrollTop}
                    initial={{ opacity: 0, scale: 0.6, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.6, y: 40 }}
                    transition={{ duration: 0.3 }}
                    className="group fixed bottom-6 right-6 z-50"
                >
                    {/* Glow ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 blur-lg opacity-60 group-hover:opacity-100 transition" />

                    {/* Button */}
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-border bg-card/70 backdrop-blur-xl shadow-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105">

                        <ArrowUp
                            size={22}
                            className="text-accent-1 transition-transform duration-300 group-hover:-translate-y-1"
                        />
                    </div>
                </motion.button>
            )}
        </AnimatePresence>
    );
}