"use client";

import { Calendar, CheckCircle2, Clock, Coffee, Layers, Users, VideoIcon, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Details() {
    return (
        <section id="schedule" className="py-32 bg-bg border-b border-border">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-accent-4 font-extrabold tracking-widest uppercase text-xs">Course Details</span>
                        <h2 className="text-5xl font-black text-text mt-4 mb-6 uppercase tracking-tighter">8 Months of Intensity</h2>


                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-card rounded-2xl border border-border">
                                <Calendar className="text-accent-1 mb-4" />
                                <div className="text-2xl font-black text-text">8 Months</div>
                                <p className="text-[10px] text-text-dim font-black uppercase tracking-widest">Enrollment duration</p>
                            </div>
                            <div className="p-6 bg-card rounded-2xl border border-border">
                                <Clock className="text-accent-2 mb-4" />
                                <div className="text-2xl font-black text-text">2 Hours</div>
                                <p className="text-[10px] text-text-dim font-black uppercase tracking-widest">Daily Live session</p>
                            </div>
                            <div className="p-6 bg-card rounded-2xl border border-border">
                                <Users className="text-accent-3 mb-4" />
                                <div className="text-2xl font-black text-text">5 Days/Wk</div>
                                <p className="text-[10px] text-text-dim font-black uppercase tracking-widest">Instructional days</p>
                            </div>
                            <div className="p-6 bg-card rounded-2xl border border-border">
                                <Zap className="text-accent-4 mb-4" />
                                <div className="text-2xl font-black text-text">1 Day/Wk</div>
                                <p className="text-[10px] text-text-dim font-black uppercase tracking-widest">Revision & Feedback</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid gap-4 mt-16">
                        {[
                            { val: '150', label: 'Total Live Classes', icon: <VideoIcon /> },
                            { val: '50+', label: 'Extra Classes', icon: <Coffee /> },
                            { val: '10+', label: 'Industry Projects', icon: <Layers /> },
                            { val: '05', label: 'Milestone Exams', icon: <CheckCircle2 /> }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center justify-between p-6 bg-card border border-border rounded-2xl group hover:border-accent-1 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="text-accent-1 opacity-50 group-hover:opacity-100 transition-opacity">
                                        {stat.icon ? stat.icon : <Zap />}
                                    </div>
                                    <div>
                                        <div className="text-sm text-white/70 font-bold  uppercase tracking-widest">{stat.label}</div>
                                    </div>
                                </div>
                                <div className="text-2xl font-black text-accent-1">{stat.val}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
