export default function Footer() {
    return (
        <footer className="border-t border-border bg-bg py-8 text-text">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">

                <p className="text-text-dim">
                    © {new Date().getFullYear()} All rights reserved.
                </p>

                <div className="flex items-center gap-6">
                    <a href="#" className="hover:text-accent-1 transition">
                        Privacy
                    </a>
                    <a href="#" className="hover:text-accent-1 transition">
                        Terms
                    </a>
                    <a href="#" className="hover:text-accent-1 transition">
                        Contact
                    </a>
                </div>

            </div>
        </footer>
    );
}