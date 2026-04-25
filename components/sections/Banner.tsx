"use client";

import { Database, Layout, Server, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';


export default function Banner() {
    return (
        <section className=" text-text font-sans selection:bg-accent-1 selection:text-bg relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-bg">
            <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-accent-1/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-20 left-[-10%] w-[400px] h-[400px] bg-accent-2/10 blur-[100px] rounded-full" />

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >

                    <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tighter text-text mb-6 uppercase">
                        Welcome to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3">
                            Full-Stack Web Development
                        </span>
                    </h1>
                    <p className="text-lg text-text-dim mb-10 max-w-xl leading-relaxed font-normal">
                        {`This portal is designed to provide my students with a clear path into the world of professional web architecture. Learn why and how we build today's digital infrastructure.`}
                    </p>

                    <div className="flex flex-wrap gap-4">

                        <button className="px-8 py-4 bg-white/5 border border-border hover:bg-white/10 text-text rounded-xl font-extrabold transition-all text-sm uppercase tracking-tight">
                            Go to GitHub
                        </button>
                    </div>


                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative"
                >
                    <div className="relative z-10 bg-card/50 border border-border p-8 rounded-3xl backdrop-blur-md shadow-2xl">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-6 bg-bg/50 rounded-2xl border border-border group hover:border-accent-1 transition-all">
                                <Layout className="text-accent-1 mb-4" />
                                <h3 className="font-extrabold text-text mb-1 uppercase text-[10px] tracking-widest">Frontend</h3>
                                <p className="text-[10px] text-text-dim font-semibold">HTML, CSS, React</p>
                            </div>
                            <div className="p-6 bg-bg/50 rounded-2xl border border-border group hover:border-accent-2 transition-all">
                                <Server className="text-accent-2 mb-4" />
                                <h3 className="font-extrabold text-text mb-1 uppercase text-[10px] tracking-widest">Backend</h3>
                                <p className="text-[10px] text-text-dim font-semibold">Node.js, APIs</p>
                            </div>
                            <div className="p-6 bg-bg/50 rounded-2xl border border-border group hover:border-accent-3 transition-all">
                                <Database className="text-accent-3 mb-4" />
                                <h3 className="font-extrabold text-text mb-1 uppercase text-[10px] tracking-widest">Database</h3>
                                <p className="text-[10px] text-text-dim font-semibold">MySQL, MongoDB</p>
                            </div>
                            <div className="p-6 bg-bg/50 rounded-2xl border border-border group hover:border-accent-4 transition-all">
                                <TrendingUp className="text-accent-4 mb-4" />
                                <h3 className="font-extrabold text-text mb-1 uppercase text-[10px] tracking-widest">DevOps</h3>
                                <p className="text-[10px] text-text-dim font-semibold">Git, Deployment</p>
                            </div>
                        </div>

                        {/* Visual Connector Lines (CSS-only) */}
                        <div className="absolute inset-0 pointer-events-none opacity-10">
                            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-1 to-transparent" />
                            <div className="absolute left-1/2 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-accent-2 to-transparent" />
                        </div>
                    </div>


                </motion.div>
            </div>
        </section>
    )
}
