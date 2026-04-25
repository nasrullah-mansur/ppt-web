import { Code2, Coffee, Globe, Layout, Monitor, Terminal, Zap } from 'lucide-react'
import React from 'react'
import { FaGithub } from 'react-icons/fa'

export default function Tools() {
    return (
        <section id="tools" className="py-32 bg-card">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-text mb-2 uppercase tracking-tight">The Professional Toolkit</h2>
                    <p className="text-xs font-bold text-text-dim uppercase tracking-widest">Essential tools for industry production</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { name: 'VS Code', icon: <Code2 />, color: 'text-accent-1', desc: 'The Modern IDE' },
                        { name: 'Git / GitHub', icon: <FaGithub />, color: 'text-text', desc: 'Version Control' },
                        { name: 'NPM / Yarn', icon: <Coffee />, color: 'text-accent-2', desc: 'Package Managers' },
                        { name: 'Chrome DevTools', icon: <Monitor />, color: 'text-accent-3', desc: 'In-Browser debugging' },
                        { name: 'Postman', icon: <Zap />, color: 'text-accent-2', desc: 'API Testing' },
                        { name: 'Terminal', icon: <Terminal />, color: 'text-accent-4', desc: 'Command Line' },
                        { name: 'Vercel / AWS', icon: <Globe />, color: 'text-accent-1', desc: 'Cloud Hosting' },
                        { name: 'Figma', icon: <Layout />, color: 'text-accent-2', desc: 'UI/UX Design' },
                    ].map((tool, i) => (
                        <div key={i} className="bg-bg border border-border p-6 rounded-2xl flex flex-col items-center text-center group hover:bg-card transition-all">
                            <div className={`${tool.color} mb-4 transform group-hover:scale-125 transition-transform`}>
                                {React.cloneElement(tool.icon as React.ReactElement)}
                            </div>
                            <h4 className="text-text font-extrabold text-[10px] uppercase tracking-[0.2em] mb-1">{tool.name}</h4>
                            <p className="text-text-dim text-[9px] uppercase font-bold tracking-widest opacity-60">{tool.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
