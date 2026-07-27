import Logo from "@/components/Logo"

export default function Navbar() {
    return (
        <header className="absolute top-0 left-0 z-20 w-full flex items-center justify-between px-12 py-6">

            <Logo />

            <nav className="hidden md:flex gap-8 text-gray-300">
                <a href="#">Features</a>
                <a href="#">Pricing</a>
                <a href="#">Download</a>
                <a href="#">Support</a>
            </nav>

            <button className="rounded-xl bg-emerald-400 px-5 py-4 font-semibold text-black shadow-[0_0_25px_rgba(16,255,180,0.5)] hover:shadow-[0_0_40px_rgba(16,255,180,0.8)] transition">
                Get Started
            </button>

        </header>
    );
}