"use client";
import { Briefcase, Bug, Cpu, CreditCard, Database, Gauge, Globe, Layers, Layout, Lock, Monitor, Plug, Search, Server, ShieldCheck, ShoppingBag, Smartphone, Workflow, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { FaGithub } from 'react-icons/fa';

export default function Modules() {
    return (
        <section id="modules" className="py-32 bg-card border-y border-border">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20 text-text">
                    <span className="text-accent-1 font-extrabold tracking-widest uppercase text-xs">Curriculum</span>
                    <h2 className="text-5xl font-black text-text mt-4 mb-4 uppercase tracking-tighter">Course Modules</h2>
                    <p className="text-text-dim font-semibold italic max-w-2xl mx-auto">
                        The complete stack of technologies you will master during this session.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-text">
                    {[
                        { title: 'HTML 5', icon: Layout },
                        { title: 'CSS 3', icon: Monitor },
                        { title: 'Git / GitHub', icon: FaGithub },
                        { title: 'CSS Frameworks', icon: Zap },
                        { title: 'Advance JavaScript', icon: Cpu },
                        { title: 'React JS with Redux', icon: Smartphone },
                        { title: 'Next JS', icon: Layers },
                        { title: 'API Integration', icon: Plug },
                        { title: 'Payment Gateway', icon: CreditCard },
                        { title: 'Security Testing', icon: ShieldCheck },
                        { title: 'Authentication', icon: Lock },
                        { title: 'Performance Optimization', icon: Gauge },
                        { title: 'SEO Optimization', icon: Search },
                        { title: 'Testing & Debugging', icon: Bug },
                        { title: 'Supabase', icon: Database },
                        { title: 'AI Integration', icon: Zap },
                        { title: 'Deployment', icon: Globe },
                        { title: 'Node JS with Express', icon: Server },
                        { title: 'MongoDB', icon: Database },
                        { title: 'PostgreSQL', icon: Database },
                        { title: 'ORM - prisma', icon: Workflow },
                        { title: 'CMS Expert', icon: ShoppingBag },
                        { title: 'Marketplace', icon: Briefcase },
                        { title: 'Docker', icon: Layers },
                    ].map((mod, i) => {
                        const Icon = mod.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-bg border border-border p-6 rounded-2xl hover:border-accent-1/50 transition-all group"
                            >
                                <div className="flex items-center gap-3 ">
                                    <div className="p-2 bg-accent-1/10 text-accent-1 rounded-lg group-hover:bg-accent-1 group-hover:text-bg transition-colors">
                                        {/* {React.cloneElement(mod.icon as React.ReactElement, { className: "text-white" })} */}
                                        {/* {mod.icon} */}
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-lg font-bold text-text uppercase tracking-tight">{mod.title}</h3>
                                </div>

                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
