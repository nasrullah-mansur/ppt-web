"use client";

import {
    Code2,
    Database,
    Layout,
    PlayCircle,
    Server,
    Sparkles,
    TrendingUp,
    UserRound,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "motion/react";

const skills = [
    {
        title: "Frontend",
        icon: Layout,
        color: "text-accent-1",
        border: "hover:border-accent-1",
        items:
            "HTML, CSS, Tailwind CSS, Advanced JavaScript, React, Redux, Next.js",
    },
    {
        title: "Backend",
        icon: Server,
        color: "text-accent-2",
        border: "hover:border-accent-2",
        items:
            "Node.js, Express.js, APIs, Data Modeling, Authentication, MVC",
    },
    {
        title: "Database",
        icon: Database,
        color: "text-accent-3",
        border: "hover:border-accent-3",
        items: "Supabase, MongoDB, PostgreSQL",
    },
    {
        title: "DevOps",
        icon: TrendingUp,
        color: "text-accent-4",
        border: "hover:border-accent-4",
        items:
            "Git, GitHub, Basic Docker, Deployment, API Integration",
    },
];

export default function Banner() {
    return (
        <section id="about" className="relative min-h-screen overflow-hidden bg-bg text-text font-sans selection:bg-accent-1 selection:text-bg">
            {/* Background effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_35%)]" />
            <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-accent-1/20 blur-[130px]" />
            <div className="absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-accent-2/20 blur-[120px]" />

            <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 py-28 lg:grid-cols-2">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="space-y-8"
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-text-dim backdrop-blur">
                        <Sparkles size={14} className="text-accent-1" />
                        Complete Career Track
                    </div>

                    {/* Heading */}
                    <div className="space-y-5">
                        <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tighter md:text-6xl lg:text-7xl">
                            Become a
                            <span className="block bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 bg-clip-text text-transparent">
                                Full-Stack Web Developer
                            </span>
                        </h1>

                        <p className="max-w-xl text-base font-medium leading-8 text-text-dim md:text-lg">
                            Learn frontend, backend, database, deployment, and real-world
                            project development with a practical and job-focused roadmap.
                        </p>
                    </div>

                    {/* Instructors */}
                    <div className="grid gap-3 text-sm font-semibold text-text-dim sm:grid-cols-2">
                        <a
                            href="https://linktr.ee/nasrullahmansur"
                            target="_blank"
                            className="group flex items-center gap-3 rounded-2xl border border-border bg-card/50 p-4 transition hover:border-accent-1 hover:bg-white/5"
                        >
                            <UserRound size={20} className="text-accent-1" />
                            <span>
                                <span className="block text-[11px] uppercase tracking-widest">
                                    Lead Instructor
                                </span>
                                <span className="text-text group-hover:underline">
                                    Nasrullah Mansur
                                </span>
                            </span>
                        </a>

                        <a
                            href="https://www.facebook.com/yasinsarkar.dev"
                            target="_blank"
                            className="group flex items-center gap-3 rounded-2xl border border-border bg-card/50 p-4 transition hover:border-accent-2 hover:bg-white/5"
                        >
                            <UserRound size={20} className="text-accent-2" />
                            <span>
                                <span className="block text-[11px] uppercase tracking-widest">
                                    Assistant Instructor
                                </span>
                                <span className="text-text group-hover:underline">
                                    Yasin Sarkar
                                </span>
                            </span>
                        </a>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4">
                        <button className="group inline-flex items-center gap-2 rounded-2xl bg-text px-7 py-4 text-sm font-black uppercase tracking-tight text-bg transition hover:-translate-y-1 hover:shadow-2xl">
                            <FaGithub size={18} />
                            Github
                        </button>

                        <button className="group inline-flex items-center gap-2 rounded-2xl border border-border bg-white/5 px-7 py-4 text-sm font-black uppercase tracking-tight text-text backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
                            <PlayCircle size={18} />
                            Watch Video
                        </button>
                    </div>
                </motion.div>

                {/* Right Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="relative"
                >
                    <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-accent-1/20 via-accent-2/20 to-accent-3/20 blur-2xl" />

                    <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card/60 p-5 shadow-2xl backdrop-blur-xl md:p-8">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-black uppercase tracking-[0.3em] text-text-dim">
                                    Course Outline
                                </p>
                                <h2 className="mt-2 text-2xl font-black">
                                    {"What we'll cover"}
                                </h2>
                            </div>

                            <div className="rounded-2xl border border-border bg-bg/60 p-3">
                                <Code2 className="text-accent-1" />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {skills.map((skill) => {
                                const Icon = skill.icon;

                                return (
                                    <div
                                        key={skill.title}
                                        className={`group rounded-3xl border border-border bg-bg/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04] ${skill.border}`}
                                    >
                                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white/5">
                                            <Icon className={skill.color} />
                                        </div>

                                        <h3 className="mb-2 text-sm font-black uppercase tracking-[0.2em]">
                                            {skill.title}
                                        </h3>

                                        <p className="text-sm font-medium leading-7 text-text-dim">
                                            {skill.items}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}