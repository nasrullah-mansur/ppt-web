"use client";

import {
    ArrowRight,
    HelpCircle,
    Mail,
    MessageCircle,
    PhoneCall,
    Sparkles,
} from "lucide-react";

export default function Question() {
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-bg py-32 text-text"
        >
            <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
                <div className="grid h-full w-full grid-cols-12">
                    {Array.from({ length: 144 }).map((_, i) => (
                        <div key={i} className="border border-text" />
                    ))}
                </div>
            </div>

            <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent-1/20 blur-[130px]" />
            <div className="absolute -bottom-32 -right-20 h-[380px] w-[380px] rounded-full bg-accent-2/20 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-6xl px-6">
                <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card/70 px-6 py-16 text-center shadow-2xl backdrop-blur-xl md:px-12 md:py-24">
                    <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-1/10 blur-3xl" />
                    <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-2/10 blur-3xl" />

                    <div className="relative mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-widest text-text-dim">
                        <Sparkles size={14} className="text-accent-1" />
                        Need Help?
                    </div>

                    <h2 className="relative mx-auto max-w-4xl text-5xl font-black uppercase leading-none tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
                        <span className="bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 bg-clip-text text-transparent">
                            Any Question?
                        </span>
                    </h2>

                    <p className="relative mx-auto mt-6 max-w-2xl text-base font-medium leading-8 text-text-dim md:text-lg">
                        Have questions about the course, career roadmap, classes, projects,
                        or enrollment? Reach out and get clear guidance before you start.
                    </p>

                    <div className="relative mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-3">
                        <a
                            href="mailto:developer.nasrullah@gmail.com"
                            className="group rounded-3xl border border-border bg-bg/70 p-6 text-left shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-accent-1/60 hover:bg-white/[0.04]"
                        >
                            <Mail className="mb-5 text-accent-1" size={28} />
                            <h3 className="mb-2 text-sm font-black uppercase tracking-widest">
                                Email
                            </h3>
                            <p className="text-sm font-medium text-text-dim">
                                developer.nasrullah@gmail.com
                            </p>
                        </a>

                        <a
                            href="tel:+8801728619733"
                            className="group rounded-3xl border border-border bg-bg/70 p-6 text-left shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-accent-2/60 hover:bg-white/[0.04]"
                        >
                            <PhoneCall className="mb-5 text-accent-2" size={28} />
                            <h3 className="mb-2 text-sm font-black uppercase tracking-widest">
                                Call
                            </h3>
                            <p className="text-sm font-medium text-text-dim">
                                Call to: 01728619733
                            </p>
                        </a>

                        <a
                            href="https://wa.me/8801728619733"
                            className="group rounded-3xl border border-border bg-bg/70 p-6 text-left shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-accent-3/60 hover:bg-white/[0.04]"
                        >
                            <MessageCircle className="mb-5 text-accent-3" size={28} />
                            <h3 className="mb-2 text-sm font-black uppercase tracking-widest">
                                Message
                            </h3>
                            <p className="text-sm font-medium text-text-dim">
                                Ask through WhatsApp
                            </p>
                        </a>
                    </div>


                </div>
            </div>
        </section>
    );
}