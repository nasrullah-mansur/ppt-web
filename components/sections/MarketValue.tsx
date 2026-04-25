"use client";
import { CheckCircle2, TrendingUp, Workflow, Zap } from 'lucide-react';
import { motion } from 'motion/react';

import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

const MARKET_DATA = [
    { year: '2021', value: 82000 },
    { year: '2022', value: 94000 },
    { year: '2023', value: 108000 },
    { year: '2024', value: 121000 },
    { year: '2025', value: 135000 },
];

export default function MarketValue() {
    return (
        <section id="market" className="py-32 bg-bg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-accent-1/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-accent-1 font-extrabold tracking-widest uppercase text-xs">Market Trends</span>
                    <h2 className="text-5xl font-black text-text mt-4 mb-4 uppercase tracking-tighter">Economic Trajectory</h2>
                    <p className="text-text-dim font-medium max-w-2xl mx-auto italic">
                        Full-stack salaries have seen a consistent upward trend over the last 5 years as digital transformation accelerates.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-20 items-center text-text">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-card border border-border p-8 rounded-3xl mb-10">
                            <div className="text-[10px] font-black text-accent-1 uppercase tracking-widest mb-6">Average Annual Salary Growth (2021 - 2026 Prediction)</div>
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={MARKET_DATA}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#d946ef" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#d946ef" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                                        <XAxis dataKey="year" stroke="#737373" fontSize={10} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#737373" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#171717', border: '1px solid #262626', borderRadius: '12px' }}
                                            itemStyle={{ color: '#d946ef', fontWeight: 'bold' }}
                                        />
                                        <Area type="monotone" dataKey="value" stroke="#d946ef" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="p-6 bg-card border border-border rounded-2xl">
                                <h4 className="text-sm font-black text-text uppercase tracking-tight flex items-center gap-2 mb-2">
                                    <TrendingUp size={16} className="text-accent-1" />
                                    Upcoming Demand
                                </h4>
                                <p className="text-xs text-text-dim leading-relaxed font-medium">
                                    By 2028, the demand for Full-Stack developers is projected to grow by <span className="text-accent-1 font-black">22%</span>. The rise of AI and Edge computing requires architects who can handle both logic and orchestration.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="space-y-8">
                        <h3 className="text-3xl font-black text-text uppercase tracking-tighter mb-8">What drives your value?</h3>
                        {[
                            { title: "Architectural Thinking", desc: "Knowing 'how' to code is standard. Knowing 'why' we use certain stacks is what gets you the high-ticket roles.", icon: Workflow },
                            { title: "End-to-End Ownership", desc: "Reducing friction between departments. Full-stack devs manage the entire product cycle, saving companies time and money.", icon: CheckCircle2 },
                            { title: "AI Augmentation", desc: "Using AI to code 10x faster while maintaining top-tier security and design integrity.", icon: Zap }
                        ].map((value, i) => {
                            const Icon = value.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex gap-6 items-start group"
                                >
                                    <div className="p-3 bg-card border border-border rounded-xl text-accent-1 group-hover:scale-110 transition-transform">
                                        {/* {React.cloneElement(value.icon as React.ReactElement, { size: 24 })} */}
                                        <Icon />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black text-text uppercase tracking-tight mb-1">{value.title}</h4>
                                        <p className="text-sm text-text-dim font-medium leading-relaxed">{value.desc}</p>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
