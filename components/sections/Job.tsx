"use client";
import { BookOpen, Globe, Server, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Job() {
    return (
        <section id="jobs" className="py-32 bg-card border-y border-border">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20 text-text">
                    <span className="text-accent-1 font-extrabold tracking-widest uppercase text-xs">Career Paths</span>
                    <h2 className="text-5xl font-black text-text mt-4 mb-4 uppercase tracking-tighter">Endless Opportunities</h2>
                    <p className="text-text-dim font-medium max-w-2xl mx-auto">
                        The tech industry offers diverse environments for full-stack developers to thrive and grow.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        {
                            title: "Startup Culture",
                            desc: "Fast-paced environment where you lead product development from day one.",
                            roles: ["CTO", "Lead Engineer", "Product Dev"],
                            icon: <Zap className="text-accent-1" />
                        },
                        {
                            title: "Enterprise",
                            desc: "Stable, high-scale projects for major global corporations and tech giants.",
                            roles: ["Solutions Architect", "Senior Dev", "System Designer"],
                            icon: <Server className="text-accent-2" />
                        },
                        {
                            title: "Freelancing",
                            desc: "Ultimate independence. Build custom solutions for clients worldwide on your terms.",
                            roles: ["Independent Dev", "Consultant", "MVP Builder"],
                            icon: <Globe className="text-accent-3" />
                        },
                        {
                            title: "Gov & Edu",
                            desc: "Building meaningful, large-scale public infrastructure and digital learning platforms.",
                            roles: ["Dev Lead", "Project Manager", "Innovator"],
                            icon: <BookOpen className="text-accent-4" />
                        }
                    ].map((job, i) => {
                        const Icon = job.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-bg border border-border p-8 rounded-[2rem] hover:shadow-xl transition-all group"
                            >
                                <div className="w-12 h-12 bg-card border border-border rounded-xl flex items-center justify-center mb-6 transition-colors">
                                    {job.icon}
                                </div>
                                <h3 className="text-xl font-black text-text uppercase tracking-tight mb-4">{job.title}</h3>
                                <p className="text-xs text-text-dim font-medium leading-relaxed mb-6">{job.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {job.roles.map((role, idx) => (
                                        <span key={idx} className="px-2 py-1 bg-card border border-border rounded text-[9px] font-black text-accent-1 uppercase tracking-widest">{role}</span>
                                    ))}
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
