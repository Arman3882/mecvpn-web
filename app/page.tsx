import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Download from "@/components/Download";
import Servers from "@/components/Servers";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-[#070B10] text-white">

            <Navbar />

            <Hero />

            <div className="relative -mt-32 h-32 bg-gradient-to-b from-transparent via-[#050b14]/70 to-[#050b14]" />

            <Features />

            <Pricing />

            <Download />

            <Servers />

            <Footer />

        </main>
    );
}