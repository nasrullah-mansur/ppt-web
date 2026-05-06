"use client";

import { Code2, Maximize } from "lucide-react";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";

const SECTIONS = [
    { id: "about", title: "About" },
    { id: "services", title: "Services" },
    { id: "outline", title: "Outlines" },
    { id: "schedule", title: "Schedule" },
    { id: "contact", title: "Contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const openHandler = () => {
        if (!open) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }

        setOpen(!open);
    };

    return (
        <nav className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-card/70 px-6 py-4 text-text backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between">
                <a href="#about">
                    <div className="flex items-center gap-3 text-2xl font-black tracking-tighter">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-1 to-accent-2 shadow-lg shadow-accent-1/20">
                            <Code2 size={21} className="text-bg" />
                        </div>

                        <span className="hidden md:block">
                            FULLSTACK<span className="text-accent-1">.DEV</span>
                        </span>
                    </div>
                </a>

                <div className="hidden rounded-full border border-border bg-bg/50 px-3 py-2 backdrop-blur lg:flex">
                    {SECTIONS.map((section) => (
                        <a
                            key={section.id}
                            href={`#${section.id}`}
                            className="rounded-full px-5 py-2 text-xs font-black uppercase tracking-widest text-text-dim transition-all hover:bg-white/5 hover:text-text"
                        >
                            {section.title}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={openHandler}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-white/5 text-text transition-all hover:border-accent-1/50 hover:bg-accent-1 hover:text-bg"
                    >
                        <Maximize size={18} />
                    </button>

                    <button className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent-1 px-6 py-2.5 text-sm font-black tracking-tight text-bg transition-all hover:-translate-y-0.5 hover:bg-accent-1/90 hover:shadow-lg hover:shadow-accent-1/20">
                        <FaGithub size={16} />
                        GitHub
                    </button>
                </div>
            </div>
        </nav>
    );
}