"use client";

import {
    CircleCheckBig,
    Database,
    MousePointer2,
    Sparkles,
    Workflow,
} from "lucide-react";
import { motion } from "motion/react";

const objectives = [
    {
        title: "Project Planning & Architecture",
        icon: MousePointer2,
        color: "text-accent-1",
        bg: "bg-accent-1/10",
        border: "border-accent-1/20",
        hover: "hover:border-accent-1",
        points: [
            "System design fundamentals",
            "Requirement analysis",
            "Scalable architecture planning",
            "Database design & workflow mapping",
        ],
    },
    {
        title: "Coding & Development",
        icon: Workflow,
        color: "text-accent-2",
        bg: "bg-accent-2/10",
        border: "border-accent-2/20",
        hover: "hover:border-accent-2",
        points: [
            "Frontend & backend development",
            "API design and integration",
            "Clean code practices & project structure",
            "Real-world feature implementation",
        ],
    },
    {
        title: "Deployment & Data Management",
        icon: Database,
        color: "text-accent-4",
        bg: "bg-accent-4/10",
        border: "border-accent-4/20",
        hover: "hover:border-accent-4",
        points: [
            "Application deployment in live environment",
            "Server & environment configuration",
            "Database management & optimization",
            "Monitoring and maintenance",
        ],
    },
];

export default function Aim() {
    return (
        <section
            id="architecture"
            className="relative overflow-hidden bg-bg py-32 text-text"
        >
            <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent-1/10 blur-[130px]" />
            <div className="absolute -bottom-32 right-0 h-[360px] w-[360px] rounded-full bg-accent-2/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-text-dim backdrop-blur">
                        <Sparkles size={14} className="text-accent-1" />
                        Course Objective
                    </div>

                    <h2 className="text-4xl font-black uppercase tracking-tight md:text-5xl lg:text-6xl">
                        What We Learn
                        <span className="block bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 bg-clip-text text-transparent">
                            Together
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-8 text-text-dim md:text-lg">
                        Our goal is to transform you into a full-stack architect. You won’t
                        just learn syntax — you’ll learn how to design, build, deploy, and
                        scale real-world systems.
                    </p>
                </motion.div>

                <div className="relative">
                    <div className="absolute left-0 top-24 hidden h-px w-full bg-gradient-to-r from-transparent via-accent-1/40 to-transparent lg:block" />

                    <div className="relative grid gap-6 lg:grid-cols-3">
                        {objectives.map((objective, index) => {
                            const Icon = objective.icon;

                            return (
                                <motion.div
                                    key={objective.title}
                                    initial={{ opacity: 0, y: 28 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -12, scale: 1.02 }}
                                    transition={{
                                        duration: 0.35,
                                        ease: "easeOut",
                                        delay: index * 0.08,
                                    }}
                                    className={`group relative overflow-hidden rounded-[2rem] border border-border bg-card/60 p-7 shadow-2xl backdrop-blur-xl transition-colors duration-300 hover:bg-white/[0.04] ${objective.hover} ${index === 1 ? "lg:mt-10" : ""
                                        }`}
                                >
                                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/5 blur-2xl transition-colors duration-300 group-hover:bg-white/10" />

                                    <div className="mb-7 flex items-center justify-between">
                                        <div
                                            className={`flex h-16 w-16 items-center justify-center rounded-2xl border ${objective.bg} ${objective.border}`}
                                        >
                                            <Icon className={objective.color} size={28} />
                                        </div>

                                        <span className="text-5xl font-black leading-none text-white/5 transition-colors duration-300 group-hover:text-white/10">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <h3 className="mb-5 text-xl font-black tracking-tight text-text">
                                        {objective.title}
                                    </h3>

                                    <ul className="space-y-4">
                                        {objective.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-3 text-sm font-medium leading-6 text-text-dim"
                                            >
                                                <CircleCheckBig
                                                    size={17}
                                                    className={`mt-0.5 shrink-0 ${objective.color}`}
                                                />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}