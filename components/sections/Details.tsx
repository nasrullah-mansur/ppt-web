"use client";

import {
    Calendar,
    CheckCircle2,
    Clock,
    Coffee,
    Layers,
    Users,
    VideoIcon,
    Zap,
} from "lucide-react";
import { motion } from "motion/react";

export default function Details() {
    return (
        <section
            id="schedule"
            className="relative overflow-hidden border-b border-border bg-bg py-32 text-text"
        >
            <div className="absolute -top-32 -left-20 h-[420px] w-[420px] rounded-full bg-accent-4/10 blur-[130px]" />
            <div className="absolute -bottom-32 right-0 h-[380px] w-[380px] rounded-full bg-accent-1/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="grid items-center gap-20 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <span className="inline-flex rounded-full border border-border bg-white/5 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-accent-4 backdrop-blur">
                            Course Details
                        </span>

                        <h2 className="bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 bg-clip-text text-transparent mt-5 mb-10 text-5xl font-black uppercase tracking-tighter ">
                            8 Months of Journey
                        </h2>

                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-accent-1/60 hover:bg-white/[0.04]">
                                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-1/10 blur-2xl" />
                                <Calendar className="relative mb-5 text-accent-1" />
                                <div className="relative text-2xl font-black text-text">
                                    8 Months
                                </div>
                                <p className="relative mt-2 text-[10px] font-black uppercase tracking-widest text-text-dim">
                                    Enrollment duration
                                </p>
                            </div>

                            <div className="group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-accent-2/60 hover:bg-white/[0.04]">
                                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-2/10 blur-2xl" />
                                <Clock className="relative mb-5 text-accent-2" />
                                <div className="relative text-2xl font-black text-text">
                                    2 Hours
                                </div>
                                <p className="relative mt-2 text-[10px] font-black uppercase tracking-widest text-text-dim">
                                    Daily Live session
                                </p>
                            </div>

                            <div className="group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-accent-3/60 hover:bg-white/[0.04]">
                                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-3/10 blur-2xl" />
                                <Users className="relative mb-5 text-accent-3" />
                                <div className="relative text-2xl font-black text-text">
                                    5 Days/Wk
                                </div>
                                <p className="relative mt-2 text-[10px] font-black uppercase tracking-widest text-text-dim">
                                    Instructional days
                                </p>
                            </div>

                            <div className="group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-accent-4/60 hover:bg-white/[0.04]">
                                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-4/10 blur-2xl" />
                                <Zap className="relative mb-5 text-accent-4" />
                                <div className="relative text-2xl font-black text-text">
                                    1 Day/Wk
                                </div>
                                <p className="relative mt-2 text-[10px] font-black uppercase tracking-widest text-text-dim">
                                    Revision & Feedback
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid gap-4 lg:mt-16">
                        {[
                            { val: "150", label: "Total Live Classes", icon: <VideoIcon /> },
                            { val: "50+", label: "Extra Classes", icon: <Coffee /> },
                            { val: "10+", label: "Total Projects", icon: <Layers /> },
                            { val: "05", label: "Milestone Exams", icon: <CheckCircle2 /> },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                whileHover={{ x: 8, scale: 1.01 }}
                                transition={{
                                    duration: 0.35,
                                    ease: "easeOut",
                                    delay: i * 0.08,
                                }}
                                className="group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-6 shadow-xl backdrop-blur-xl transition-colors duration-300 hover:border-accent-1/60 hover:bg-white/[0.04]"
                            >
                                <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-white/5 blur-2xl transition-colors duration-300 group-hover:bg-accent-1/10" />

                                <div className="relative flex items-center justify-between gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-1/20 bg-accent-1/10 text-accent-1 opacity-70 transition-all duration-300 group-hover:bg-accent-1 group-hover:text-bg group-hover:opacity-100">
                                            {stat.icon ? stat.icon : <Zap />}
                                        </div>

                                        <div>
                                            <div className="text-sm font-bold uppercase tracking-widest text-white/70">
                                                {stat.label}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-3xl font-black text-accent-1">
                                        {stat.val}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}