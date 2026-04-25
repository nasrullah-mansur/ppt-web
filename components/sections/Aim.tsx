"use client";

import { Database, MousePointer2, Workflow } from 'lucide-react';
import { motion } from 'motion/react';

export default function Aim() {
    return (
        <section id="architecture" className="pb-32 bg-bg">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-accent-1 font-extrabold tracking-widest uppercase text-xs">Course Objective</span>
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-text mt-4 mb-6 tracking-tight uppercase">What We Build Together</h2>
                    <p className="text-lg text-text-dim max-w-2xl mx-auto leading-relaxed">
                        {`Our goal is to transform you into a full-stack architect. You won't just learn syntax; you'll learn how to engineer scalable systems.`}
                    </p>
                </div>

                <div className="relative">
                    {/* Connector Path */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-accent-1 via-accent-2 to-card opacity-20 hidden lg:block" />

                    <div className="grid lg:grid-cols-3 gap-12 relative z-10">
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-card border border-border p-8 rounded-3xl text-center shadow-xl"
                        >
                            <div className="w-16 h-16 bg-accent-1/10 text-accent-1 rounded-2xl mx-auto flex items-center justify-center mb-6 border border-accent-1/20">
                                <MousePointer2 />
                            </div>
                            <h3 className="text-lg font-extrabold text-text mb-2 uppercase tracking-tight">User Action</h3>
                            <p className="text-xs font-semibold text-text-dim px-4 leading-relaxed">User interacts with the client-side React interface.</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-card border border-border p-8 rounded-3xl text-center transform lg:translate-y-12 shadow-xl"
                        >
                            <div className="w-16 h-16 bg-accent-2/10 text-accent-2 rounded-2xl mx-auto flex items-center justify-center mb-6 border border-accent-2/20">
                                <Workflow />
                            </div>
                            <h3 className="text-lg font-extrabold text-text mb-2 uppercase tracking-tight">REST / GraphQL API</h3>
                            <p className="text-xs font-semibold text-text-dim px-4 leading-relaxed">The frontend sends structured requests to the backend server.</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-card border border-border p-8 rounded-3xl text-center shadow-xl"
                        >
                            <div className="w-16 h-16 bg-accent-4/10 text-accent-4 rounded-2xl mx-auto flex items-center justify-center mb-6 border border-accent-4/20">
                                <Database />
                            </div>
                            <h3 className="text-lg font-extrabold text-text mb-2 uppercase tracking-tight">Data Storage</h3>
                            <p className="text-xs font-semibold text-text-dim px-4 leading-relaxed">Server processes logic and persists data in the database layer.</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
