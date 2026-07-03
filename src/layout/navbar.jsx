import { useState } from 'react'

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)

    return (
        <nav className="fixed top-0 left-0 w-full z-50 border-b-1 border-zinc-200 backdrop-blur-md bg-[rgba(255,255,255,0.35)] flex flex-row items-center justify-between">
            <a href="#" className="text-2xl font-bold font-zinc-800 py-5 px-10 border-r-1 border-zinc-200 transition duration-300 ease-in-out hover:bg-blue-700 hover:border-blue-700 hover:text-white shrink-0">ICARUS LINE</a>

            <button
                className="md:hidden p-5 border-l-1 border-zinc-200"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    {mobileOpen ? (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    )}
                </svg>
            </button>

            <div className="hidden md:flex flex-row">
                <a href="#about" className="text-1xl font-zinc-800 p-6 border-l-1 border-zinc-200 transition duration-300 ease-in-out hover:bg-white">About Us</a>
                <a href="#solutions" className="text-1xl font-zinc-800 p-6 border-l-1 border-zinc-200 transition duration-300 ease-in-out hover:bg-white">Our Solutions</a>
                <a href="#contact" className="text-1xl font-zinc-800 p-6 border-l-1 border-zinc-200 transition duration-300 ease-in-out hover:bg-white">Contact</a>
            </div>

            {mobileOpen && (
                <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-b-1 border-zinc-200 md:hidden flex flex-col">
                    <a href="#about" className="p-5 border-t-1 border-zinc-200 hover:bg-slate-50 transition" onClick={() => setMobileOpen(false)}>About Us</a>
                    <a href="#solutions" className="p-5 border-t-1 border-zinc-200 hover:bg-slate-50 transition" onClick={() => setMobileOpen(false)}>Our Solutions</a>
                    <a href="#contact" className="p-5 border-t-1 border-zinc-200 hover:bg-slate-50 transition" onClick={() => setMobileOpen(false)}>Contact</a>
                </div>
            )}
        </nav>
    )
}
