"use client";

import {
    Briefcase,
    Building2,
    CheckCircle2,
    Code2,
    DollarSign,
    Globe,
    GraduationCap,
    Layers,
    Laptop,
    Rocket,
    TrendingUp,
    Users,
    Workflow,
    Zap,
} from "lucide-react";
import { motion } from "motion/react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const salaryData = [
    { year: "2020", salary: 70000 },
    { year: "2021", salary: 82000 },
    { year: "2022", salary: 94000 },
    { year: "2023", salary: 108000 },
    { year: "2024", salary: 121000 },
    { year: "2025", salary: 135000 },
];

const sectors = [
    { title: "Software Companies", icon: Building2 },
    { title: "Startups", icon: Rocket },
    { title: "Tech Agencies", icon: Laptop },
    { title: "Multinational Companies", icon: Globe },
    { title: "SaaS Businesses", icon: Layers },
    { title: "Remote Teams", icon: Users },
];

const careerPaths = [
    "Frontend Developer",
    "Backend Developer",
    "Full-Stack Developer",
    "DevOps Engineer",
    "UI/UX + Frontend Developer",
    "Freelance Developer",
];

const incomeStreams = [
    "Full-time job",
    "Remote job",
    "Freelancing",
    "Building SaaS products",
    "Teaching & mentoring",
    "Blogging & content creation",
    "Open-source contribution",
    "Personal digital products",
];

const earningLevels = [
    {
        level: "Beginner",
        experience: "0–1 year",
        income: "$300–$1,500/month",
    },
    {
        level: "Intermediate",
        experience: "1–3 years",
        income: "$1,500–$4,000/month",
    },
    {
        level: "Advanced",
        experience: "3–5+ years",
        income: "$4,000–$10,000+/month",
    },
];

export default function CareerOpportunities() {
    return (
        <section
            id="career-opportunities"
            className="relative overflow-hidden bg-bg py-32 text-text"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_32%)]" />
            <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-accent-1/10 blur-[130px]" />
            <div className="absolute -bottom-32 -left-20 h-[380px] w-[380px] rounded-full bg-accent-2/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >
                    <span className="inline-flex rounded-full border border-border bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-widest text-accent-1 shadow-lg backdrop-blur-xl">
                        Career Opportunities
                    </span>

                    <h2 className="mt-5 mb-6 text-4xl font-black uppercase leading-tight tracking-tighter md:text-5xl lg:text-6xl">
                        Why Choose
                        <span className="block bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 bg-clip-text text-transparent">
                            Web Development?
                        </span>
                    </h2>

                    <p className="mx-auto max-w-2xl text-base font-medium leading-8 text-text-dim md:text-lg">
                        Web development is a practical career because every business needs
                        websites, web apps, dashboards, online stores, and digital systems.
                        A skilled developer can work in many industries and earn from many
                        income sources.
                    </p>
                </motion.div>

                <div className="mb-20 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {sectors.map((sector, i) => {
                        const Icon = sector.icon;

                        return (
                            <motion.div
                                key={sector.title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                transition={{ duration: 0.35, delay: i * 0.05 }}
                                className="group relative overflow-hidden rounded-[1.75rem] border border-border bg-card/60 p-6 shadow-xl backdrop-blur-xl transition-colors duration-300 hover:border-accent-1/60 hover:bg-white/[0.04]"
                            >
                                <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-white/5 blur-2xl transition-colors duration-300 group-hover:bg-accent-1/10" />

                                <div className="relative flex items-center gap-4">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-1/20 bg-accent-1/10 text-accent-1 transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-1 group-hover:text-bg">
                                        <Icon size={26} />
                                    </div>

                                    <h3 className="text-lg font-black uppercase tracking-tight">
                                        {sector.title}
                                    </h3>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -32 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-[2rem] border border-border bg-card/60 p-8 shadow-2xl backdrop-blur-xl"
                    >
                        <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent-1/10 blur-3xl" />

                        <div className="relative mb-7 flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-1/20 bg-accent-1/10">
                                <Workflow className="text-accent-1" />
                            </div>

                            <h3 className="text-2xl font-black uppercase tracking-tight">
                                Career Paths
                            </h3>
                        </div>

                        <div className="relative grid gap-4 sm:grid-cols-2">
                            {careerPaths.map((path) => (
                                <div
                                    key={path}
                                    className="group flex items-center gap-3 rounded-2xl border border-border bg-bg/60 p-4 transition-colors duration-300 hover:border-accent-1/50 hover:bg-white/[0.04]"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="shrink-0 text-accent-1 transition-transform duration-300 group-hover:scale-110"
                                    />
                                    <span className="text-sm font-bold text-text-dim">
                                        {path}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 32 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-[2rem] border border-border bg-card/60 p-8 shadow-2xl backdrop-blur-xl"
                    >
                        <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent-2/10 blur-3xl" />

                        <div className="relative mb-7 flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-2/20 bg-accent-2/10">
                                <DollarSign className="text-accent-2" />
                            </div>

                            <h3 className="text-2xl font-black uppercase tracking-tight">
                                Income Sources
                            </h3>
                        </div>

                        <div className="relative grid gap-4 sm:grid-cols-2">
                            {incomeStreams.map((income) => (
                                <div
                                    key={income}
                                    className="group flex items-center gap-3 rounded-2xl border border-border bg-bg/60 p-4 transition-colors duration-300 hover:border-accent-2/50 hover:bg-white/[0.04]"
                                >
                                    <Zap
                                        size={18}
                                        className="shrink-0 text-accent-2 transition-transform duration-300 group-hover:scale-110"
                                    />
                                    <span className="text-sm font-bold text-text-dim">
                                        {income}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}