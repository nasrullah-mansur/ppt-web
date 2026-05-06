"use client";

import {
    Briefcase,
    Bug,
    Cpu,
    CreditCard,
    Database,
    Gauge,
    Globe,
    Layers,
    Layout,
    Lock,
    Monitor,
    Plug,
    Search,
    Server,
    ShieldCheck,
    ShoppingBag,
    Smartphone,
    Workflow,
    Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { FaGithub } from "react-icons/fa";

export default function Modules() {
    return (
        <section
            id="outline"
            className="relative overflow-hidden border-y border-border bg-card py-32 text-text"
        >
            <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent-1/10 blur-[130px]" />
            <div className="absolute -bottom-32 -right-20 h-[380px] w-[380px] rounded-full bg-accent-2/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="mb-20 text-center text-text">
                    <span className="inline-flex rounded-full border border-border bg-white/5 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-accent-1 backdrop-blur">
                        Curriculum
                    </span>

                    <h2 className="bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 bg-clip-text text-transparent mt-5 mb-5 text-5xl font-black uppercase tracking-tighter ">
                        Course Outline
                    </h2>

                    <p className="mx-auto max-w-2xl font-semibold italic text-text-dim">
                        The complete stack of technologies you will master during this
                        session.
                    </p>
                </div>

                <div className="grid gap-4 text-text md:grid-cols-2 lg:grid-cols-3">
                    {[
                        { title: "HTML 5", icon: Layout },
                        { title: "CSS 3", icon: Monitor },
                        { title: "Git / GitHub", icon: FaGithub },
                        { title: "CSS Frameworks", icon: Zap },
                        { title: "Advance JavaScript", icon: Cpu },
                        { title: "React JS with Redux", icon: Smartphone },
                        { title: "Next JS", icon: Layers },
                        { title: "API Integration", icon: Plug },
                        { title: "Payment Gateway", icon: CreditCard },
                        { title: "Security Testing", icon: ShieldCheck },
                        { title: "Authentication", icon: Lock },
                        { title: "Performance Optimization", icon: Gauge },
                        { title: "SEO Optimization", icon: Search },
                        { title: "Testing & Debugging", icon: Bug },
                        { title: "Supabase", icon: Database },
                        { title: "AI Integration", icon: Zap },
                        { title: "Deployment", icon: Globe },
                        { title: "Node JS with Express", icon: Server },
                        { title: "MongoDB", icon: Database },
                        { title: "PostgreSQL", icon: Database },
                        { title: "Prisma ORM", icon: Workflow },
                        { title: "CMS Expert", icon: ShoppingBag },
                        { title: "Marketplace", icon: Briefcase },
                        { title: "Basic Docker", icon: Layers },
                    ].map((mod, i) => {
                        const Icon = mod.icon;

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                transition={{
                                    duration: 0.35,
                                    ease: "easeOut",
                                    delay: i * 0.03,
                                }}
                                className="group relative overflow-hidden rounded-3xl border border-border bg-bg/70 p-6 shadow-xl backdrop-blur-xl transition-colors duration-300 hover:border-accent-1/60 hover:bg-white/[0.04]"
                            >
                                <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-white/5 blur-2xl transition-colors duration-300 group-hover:bg-accent-1/10" />

                                <div className="relative flex items-center gap-4">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-1/20 bg-accent-1/10 text-accent-1 transition-all duration-300 group-hover:bg-accent-1 group-hover:text-bg group-hover:shadow-lg">
                                        <Icon className="h-7 w-7" />
                                    </div>

                                    <h3 className="text-lg font-bold uppercase tracking-tight text-text">
                                        {mod.title}
                                    </h3>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}