"use client";

import { CheckCircle2, TrendingUp, Workflow, Zap } from "lucide-react";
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

const MARKET_DATA = [
    { year: "2021", salary: 82000 },
    { year: "2022", salary: 94000 },
    { year: "2023", salary: 108000 },
    { year: "2024", salary: 121000 },
    { year: "2025", salary: 135000 },
];

export default function MarketValue() {
    return (
        <section id="market" className="relative overflow-hidden bg-bg py-32 text-text">
            <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-accent-1/10 blur-[120px]" />

            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-20 text-center">
                    <span className="inline-flex rounded-full border border-border bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-widest text-accent-1 backdrop-blur">
                        Market Trends
                    </span>

                    <h2 className="bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 bg-clip-text text-transparent mt-5 mb-5 text-5xl font-black uppercase tracking-tighter">
                        Economic Trajectory
                    </h2>

                    <p className="mx-auto max-w-2xl text-text-dim font-medium italic leading-relaxed">
                        Web development is a strong career choice because almost every
                        business needs websites, apps, dashboards, and online systems.
                    </p>
                </div>

                <div className="grid items-center gap-20 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative rounded-3xl border border-border bg-card/70 p-8 shadow-2xl backdrop-blur-xl">
                            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <div className="text-[11px] font-black uppercase tracking-widest text-accent-1">
                                        Average Annual Salary Growth
                                    </div>
                                    <p className="mt-2 text-sm font-medium text-text-dim">
                                        Estimated yearly income growth from 2021 to 2025.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-accent-1/20 bg-accent-1/10 px-5 py-3 text-right">
                                    <div className="text-2xl font-black text-accent-1">$53k+</div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-text-dim">
                                        Growth
                                    </p>
                                </div>
                            </div>

                            <div className="h-[320px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart
                                        data={MARKET_DATA}
                                        margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
                                    >
                                        <defs>
                                            <linearGradient id="salaryColor" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#d946ef" stopOpacity={0.35} />
                                                <stop offset="95%" stopColor="#d946ef" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid strokeDasharray="4 4" stroke="#262626" />

                                        <XAxis
                                            dataKey="year"
                                            stroke="#a3a3a3"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                        />

                                        <YAxis
                                            stroke="#a3a3a3"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                            tickFormatter={(value) => `$${value / 1000}k`}
                                        />

                                        <Tooltip
                                            formatter={(value) => [`$${Number(value).toLocaleString()}`, "Average Salary"]}
                                            labelFormatter={(label) => `Year: ${label}`}
                                            contentStyle={{
                                                backgroundColor: "#171717",
                                                border: "1px solid #262626",
                                                borderRadius: "14px",
                                                color: "#ffffff",
                                            }}
                                            itemStyle={{
                                                color: "#d946ef",
                                                fontWeight: "bold",
                                            }}
                                        />

                                        <Area
                                            type="monotone"
                                            dataKey="salary"
                                            stroke="#d946ef"
                                            strokeWidth={4}
                                            fill="url(#salaryColor)"
                                            dot={{
                                                r: 5,
                                                strokeWidth: 2,
                                                fill: "#171717",
                                                stroke: "#d946ef",
                                            }}
                                            activeDot={{
                                                r: 7,
                                                strokeWidth: 2,
                                                fill: "#d946ef",
                                                stroke: "#ffffff",
                                            }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            <p className="mt-5 text-center text-xs font-semibold uppercase tracking-widest text-text-dim">
                                Salary trend: $82k in 2021 → $135k in 2025
                            </p>
                        </div>

                        <div className="mt-8 rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-xl">
                            <h4 className="mb-3 flex items-center gap-2 text-sm font-black uppercase">
                                <TrendingUp size={16} className="text-accent-1" />
                                Upcoming Demand
                            </h4>

                            <p className="text-sm font-medium leading-relaxed text-text-dim">
                                The demand for web developers is growing. Businesses need
                                developers to build websites, web apps, admin panels, online
                                stores, and digital products.
                            </p>
                        </div>
                    </motion.div>

                    <div className="space-y-10">
                        <h3 className="text-3xl font-black uppercase tracking-tighter">
                            What drives your value?
                        </h3>

                        {[
                            {
                                title: "Architectural Thinking",
                                desc: "A good developer does not only write code. A good developer understands how a project should be planned, built, and improved.",
                                icon: Workflow,
                            },
                            {
                                title: "Ability to Build Full-Stack Applications",
                                desc: "Companies like developers who can work on both frontend and backend. This makes you more useful and more valuable.",
                                icon: CheckCircle2,
                            },
                            {
                                title: "AI Augmentation",
                                desc: "AI tools can help developers work faster. But you still need real knowledge to build safe, clean, and professional projects.",
                                icon: Zap,
                            },
                        ].map((item, i) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group flex items-start gap-5"
                                >
                                    <div className="rounded-xl border border-border bg-card p-3 text-accent-1 transition group-hover:scale-110">
                                        <Icon />
                                    </div>

                                    <div>
                                        <h4 className="mb-2 text-lg font-black uppercase tracking-tight">
                                            {item.title}
                                        </h4>

                                        <p className="text-sm font-medium leading-relaxed text-text-dim">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}