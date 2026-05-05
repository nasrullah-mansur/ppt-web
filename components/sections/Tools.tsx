import {
    Code2,
    Coffee,
    Globe,
    Layout,
    Monitor,
    Terminal,
    Zap,
} from "lucide-react";
import React from "react";
import { FaGithub } from "react-icons/fa";

export default function Tools() {
    return (
        <section
            id="tools"
            className="relative overflow-hidden border-y border-border bg-card py-32 text-text"
        >
            <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent-1/10 blur-[130px]" />
            <div className="absolute -bottom-32 -right-20 h-[360px] w-[360px] rounded-full bg-accent-2/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="mb-16 flex flex-col items-center text-center">
                    <span className="mb-5 inline-flex rounded-full border border-border bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-widest text-accent-1 backdrop-blur">
                        Toolkit
                    </span>

                    <h2 className="bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 bg-clip-text text-transparent mb-3 text-4xl font-black uppercase tracking-tight md:text-5xl">
                        The Professional Toolkit
                    </h2>

                    <p className="text-xs font-bold uppercase tracking-widest text-text-dim">
                        Essential tools for industry production
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-5 md:grid-cols-4 lg:gap-6">
                    {[
                        {
                            name: "VS Code",
                            icon: <Code2 className="h-7 w-7" />,
                            color: "text-accent-1",
                            desc: "The Modern IDE",
                        },
                        {
                            name: "Git / GitHub",
                            icon: <FaGithub className="h-7 w-7" />,
                            color: "text-text",
                            desc: "Version Control",
                        },
                        {
                            name: "NPM / Yarn",
                            icon: <Coffee className="h-7 w-7" />,
                            color: "text-accent-2",
                            desc: "Package Managers",
                        },
                        {
                            name: "Chrome DevTools",
                            icon: <Monitor className="h-7 w-7" />,
                            color: "text-accent-3",
                            desc: "In-Browser debugging",
                        },
                        {
                            name: "Postman",
                            icon: <Zap className="h-7 w-7" />,
                            color: "text-accent-2",
                            desc: "API Testing",
                        },
                        {
                            name: "Terminal",
                            icon: <Terminal className="h-7 w-7" />,
                            color: "text-accent-4",
                            desc: "Command Line",
                        },
                        {
                            name: "Vercel / AWS",
                            icon: <Globe className="h-7 w-7" />,
                            color: "text-accent-1",
                            desc: "Cloud Hosting",
                        },
                        {
                            name: "Figma",
                            icon: <Layout className="h-7 w-7" />,
                            color: "text-accent-2",
                            desc: "UI/UX Design",
                        },
                    ].map((tool, i) => (
                        <div
                            key={i}
                            className="group relative overflow-hidden rounded-3xl border border-border bg-bg/70 p-6 text-center shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-accent-1/60 hover:bg-white/[0.04]"
                        >
                            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/5 blur-2xl transition-colors duration-300 group-hover:bg-accent-1/10" />

                            <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-white/5 transition-all duration-300 group-hover:scale-110 group-hover:border-accent-1/40 group-hover:bg-accent-1/10">
                                <div
                                    className={`${tool.color} transition-transform duration-300 group-hover:scale-110`}
                                >
                                    {tool.icon}
                                </div>
                            </div>

                            <h4 className="relative mb-2 text-[11px] font-black uppercase tracking-[0.2em] text-text">
                                {tool.name}
                            </h4>

                            <p className="relative text-[9px] font-bold uppercase tracking-widest text-text-dim opacity-70">
                                {tool.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}