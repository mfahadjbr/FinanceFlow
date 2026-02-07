'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Banknote, ArrowRight, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Features', href: '/features' },
        { name: 'Solutions', href: '/solutions' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'About', href: '/about' },
    ];

    return (
        <>
            <header className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex w-full items-center justify-between border-b transition-all duration-300 px-6 py-4 md:px-12",
                scrolled
                    ? "bg-[#f6f8f7]/80 dark:bg-[#0A0E0B]/80 backdrop-blur-xl border-slate-200 dark:border-[#274532] py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
                    : "bg-transparent border-transparent"
            )}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2"
                >
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="flex items-center justify-center text-[#22C55E] h-10 w-10 bg-white/10 dark:bg-white/5 rounded-xl shadow-inner-white translate-y-0 group-hover:-translate-y-1 transition-transform">
                            <Banknote size={28} />
                        </div>
                        <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white font-display">
                            Finance<span className="text-[#22C55E]">Flow</span>
                        </h2>
                    </Link>
                </motion.div>

                <nav className="hidden md:flex items-center gap-10">
                    {navLinks.map((item, i) => (
                        <motion.div
                            key={item.href}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Link
                                href={item.href}
                                className={clsx(
                                    "text-sm font-bold transition-all relative group",
                                    pathname === item.href
                                        ? "text-[#22C55E]"
                                        : "text-slate-600 hover:text-[#22C55E] dark:text-slate-300 dark:hover:text-[#22C55E]"
                                )}
                            >
                                {item.name}
                                <span className={clsx(
                                    "absolute -bottom-1 left-0 h-0.5 bg-[#22C55E] transition-all duration-300",
                                    pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
                                )} />
                            </Link>
                        </motion.div>
                    ))}
                </nav>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="hidden sm:flex items-center gap-6"
                >
                    <Link href="/login" className="text-sm font-bold text-slate-600 dark:text-white hover:text-[#22C55E] transition-colors">
                        Log In
                    </Link>
                    <Link href="/dashboard" className="group relative flex items-center justify-center overflow-hidden rounded-full bg-[#22C55E] px-6 py-2.5 text-sm font-black text-[#0A0E0B] shadow-lg shadow-[#22C55E]/30 hover:shadow-[#22C55E]/50 transition-all active:scale-95">
                        <span className="relative z-10 flex items-center gap-2">
                            Get Started
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </Link>
                </motion.div>

                {/* Mobile Menu Button */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.button>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMenuOpen(false)}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -20, height: 0 }}
                            className="md:hidden fixed top-[72px] left-0 w-full bg-[#f6f8f7] dark:bg-[#0A0E0B]/95 backdrop-blur-2xl border-b border-slate-200 dark:border-[#274532] p-8 z-40 shadow-2xl overflow-hidden"
                        >
                            <div className="flex flex-col gap-6">
                                {navLinks.map((item, i) => (
                                    <motion.div
                                        key={item.href}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <Link
                                            href={item.href}
                                            className={clsx(
                                                "text-xl font-black transition-colors",
                                                pathname === item.href ? "text-[#22C55E]" : "text-slate-600 dark:text-slate-300 hover:text-[#22C55E]"
                                            )}
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            {item.name}
                                        </Link>
                                    </motion.div>
                                ))}
                                <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col gap-4">
                                    <Link href="/login" className="text-lg font-bold text-slate-900 dark:text-white" onClick={() => setIsMenuOpen(false)}>Log In</Link>
                                    <Link href="/dashboard" className="flex items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-8 py-4 text-lg font-black text-[#0A0E0B]" onClick={() => setIsMenuOpen(false)}>
                                        Get Started
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
