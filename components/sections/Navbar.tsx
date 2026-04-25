import { Code2 } from "lucide-react";

const SECTIONS = [
    { id: 'hero', title: 'Home' },
    { id: 'definition', title: 'About' },
    { id: 'modules', title: 'Services' },
    { id: 'schedule', title: 'Modules' },
];


export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2 font-extrabold text-2xl text-text tracking-tighter">
                    <div className="w-8 h-8 bg-gradient-to-br from-accent-1 to-accent-2 rounded-md flex items-center justify-center">
                        <Code2 size={20} className="text-bg" />
                    </div>
                    <span>FULLSTACK<span className="text-accent-1">.DEV</span></span>
                </div>

                <div className="ml-auto mr-10 lg:flex gap-8">
                    {SECTIONS.map((section) => (
                        <button
                            key={section.id}

                            className={`text-xs font-bold uppercase tracking-widest text-white`}
                        >
                            {section.title}
                        </button>
                    ))}
                </div>

                <button className="bg-accent-1 cursor-pointer hover:bg-accent-1/90 text-bg px-6 py-2 rounded-full text-sm font-bold tracking-tight transition-all">
                    GitHub
                </button>
            </div>
        </nav>
    )
}
