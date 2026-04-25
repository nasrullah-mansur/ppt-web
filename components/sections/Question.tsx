
export default function Question() {
    return (
        <section id="career" className="py-32 bg-bg relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="grid grid-cols-12 h-full w-full">
                    {Array.from({ length: 144 }).map((_, i) => (
                        <div key={i} className="border border-bg" />
                    ))}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">

                <h2 className="font-black uppercase lg:text-[140px]">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3">
                        Any
                        <br />
                        Question
                        <br />
                        ?
                    </span>
                </h2>


            </div>
        </section>
    )
}
