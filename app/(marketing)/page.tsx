'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform, Variants } from 'framer-motion';
import {
    Banknote, // payments
    Activity, // monitoring
    Tag,      // label
    Users,    // group_add
    Lock,     // lock
    Server,   // api
    Clock,    // schedule
    TrendingUp,
    PlayCircle,
    Triangle, // change_history equivalent
    Gem,      // diamond
    Zap,      // bolt
    Waves,    // ocean/waves
    Hexagon,
    ThumbsUp,
    Share2,
    Mail,
    Menu,
    X,
    Star,
    ArrowRight,
    CheckCircle2,
    Globe,
    ZapIcon,
    ShieldCheck
} from 'lucide-react';
import { clsx } from 'clsx';
import Image from 'next/image';

// --- Animation Variants ---
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } }
};

export default function LandingPage() {
    return (
        <div className="bg-[#f6f8f7] dark:bg-[#0A0E0B] font-display text-slate-900 dark:text-white antialiased min-h-screen flex flex-col overflow-x-hidden transition-colors selection:bg-[#22C55E]/30 selection:text-[#22C55E]">

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="relative pb-20 md:pt-32 md:pb-32 px-4 overflow-hidden">
                    {/* Background Elements */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[#22C55E]/10 blur-[150px] rounded-full opacity-30 pointer-events-none" />

                    {/* Floating Decorative Elements */}
                    <motion.div
                        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-40 left-[10%] hidden lg:block opacity-20 dark:opacity-40"
                    >
                        <div className="size-20 rounded-2xl bg-gradient-to-br from-[#22C55E] to-emerald-500 blur-xl" />
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-40 right-[15%] hidden lg:block opacity-20 dark:opacity-40"
                    >
                        <div className="size-32 rounded-full bg-gradient-to-br from-emerald-400 to-[#22C55E] blur-2xl" />
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="mx-auto max-w-6xl flex flex-col items-center text-center relative z-10"
                    >
                        <motion.span
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-4 py-1.5 text-xs font-bold text-[#22C55E] mb-8 backdrop-blur-sm shadow-lg shadow-[#22C55E]/10"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
                            </span>
                            New: AI-Powered Financial Forecasting
                        </motion.span>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 dark:text-white mb-8 max-w-5xl leading-[0.95] font-display"
                        >
                            Financial Intelligence <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22C55E] via-emerald-400 to-[#22C55E] bg-[length:200%_auto] animate-gradient-fast">
                                Redefined for Growth
                            </span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-lg md:text-2xl text-slate-600 dark:text-[#94A3B8] max-w-2xl mb-12 leading-relaxed font-medium"
                        >
                            Empower your enterprise with real-time analytics, automated reporting, and the most fluid financial experience ever built.
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col sm:flex-row gap-5 w-full justify-center mb-24"
                        >
                            <Link href="/dashboard" className="group relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#22C55E] px-10 py-5 text-lg font-black text-[#0A0E0B] shadow-[0_10px_30px_rgba(34,197,94,0.4)] hover:shadow-[0_15px_40px_rgba(34,197,94,0.6)] transition-all hover:-translate-y-1 active:scale-95">
                                <span className="relative z-10 flex items-center gap-2">
                                    Start Free Trial
                                    <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </Link>
                            <button className="flex items-center justify-center rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md px-10 py-5 text-lg font-bold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all hover:-translate-y-1">
                                <PlayCircle className="mr-2 text-[#22C55E]" size={24} />
                                Watch Concept
                            </button>
                        </motion.div>

                        {/* Dashboard Preview */}
                        <motion.div
                            variants={itemVariants}
                            className="relative w-full max-w-6xl mx-auto px-4 perspective-1000"
                        >
                            <motion.div
                                initial={{ rotateX: 10, y: 40, opacity: 0 }}
                                animate={{ rotateX: 0, y: 0, opacity: 1 }}
                                transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                                className="relative rounded-3xl border border-white/20 dark:border-white/5 bg-white/10 dark:bg-[#111613]/30 backdrop-blur-2xl p-3 shadow-[0_40px_100px_rgba(0,0,0,0.4)] overflow-hidden group"
                            >
                                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#22C55E]/80 to-transparent" />

                                <div className="rounded-2xl overflow-hidden bg-slate-900 border border-white/10 aspect-[16/10] relative shadow-2xl">
                                    <Image
                                        src="/hero-section.png"
                                        alt="FinanceFlow Dashboard Preview"
                                        fill
                                        className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000"
                                        priority
                                    />

                                    {/* Glass Overlay with Stats & Effects */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent pointer-events-none" />
                                    <div className="absolute inset-0 bg-[#22C55E]/5 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700" />

                                    <div className="absolute bottom-10 left-10 flex flex-col gap-4 pointer-events-none translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                                        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl flex items-center gap-4">
                                            <div className="size-12 rounded-xl bg-[#22C55E]/20 flex items-center justify-center text-[#22C55E]">
                                                <TrendingUp size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Growth</p>
                                                <p className="text-xl font-black text-white">+32.4%</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Decorative Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                                        <div className="size-20 rounded-full bg-[#22C55E] flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.6)] cursor-pointer hover:scale-110 transition-transform">
                                            <PlayCircle fill="black" size={40} className="text-black" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Reflection / Glow below */}
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-[#22C55E]/20 blur-3xl rounded-full opacity-50" />
                        </motion.div>
                    </motion.div>
                </section>

                {/* Trusted By Section */}
                <section className="py-12 border-y border-slate-200 dark:border-slate-800/50 bg-slate-50/50 dark:bg-black/20 overflow-hidden">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeIn}
                        className="max-w-6xl mx-auto px-4"
                    >
                        <p className="text-center text-sm font-semibold text-slate-500 dark:text-slate-500 mb-10 uppercase tracking-[0.2em]">Trusted by industry leaders worldwide</p>
                        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                            <TrustedLogo icon={Triangle} name="ACME" />
                            <TrustedLogo icon={Gem} name="GEMSTONE" />
                            <TrustedLogo icon={Zap} name="VOLTWAVE" />
                            <TrustedLogo icon={Waves} name="OCEANBLUE" />
                            <TrustedLogo icon={Hexagon} name="HEXTECH" />
                        </div>
                    </motion.div>
                </section>

                {/* Testimonials Marquee */}
                <section className="py-24 bg-white dark:bg-[#0A0E0B] overflow-hidden">
                    <div className="max-w-6xl mx-auto px-4 mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white text-center"
                        >
                            Loved by Finance Teams <br />
                            <span className="text-[#22C55E]">Around the Globe</span>
                        </motion.h2>
                    </div>

                    <div className="relative flex overflow-x-hidden">
                        <motion.div
                            animate={{ x: [0, -1035 * 2] }}
                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                            className="flex gap-8 whitespace-nowrap py-12"
                        >
                            {[...testimonials, ...testimonials].map((t, i) => (
                                <TestimonialCard key={i} {...t} />
                            ))}
                        </motion.div>

                        {/* Gradient Fades for Marquee */}
                        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#f6f8f7] dark:from-[#0A0E0B] to-transparent z-10" />
                        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#f6f8f7] dark:from-[#0A0E0B] to-transparent z-10" />
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-32 px-4 relative overflow-hidden">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-20 text-center lg:text-left"
                        >
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 font-display">
                                Engineered for <br />
                                <span className="text-[#22C55E]">Modern Finance</span>
                            </h2>
                            <p className="text-xl text-slate-600 dark:text-[#94A3B8] max-w-3xl leading-relaxed">
                                Our platform combines high-frequency data processing with a beautiful, intuitive interface that your team will actually enjoy using every day.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <FeatureCard
                                icon={Activity}
                                title="Real-time Analytics"
                                desc="Instant insights into your cash flow with live data processing. Visualize trends as they happen."
                            />
                            <FeatureCard
                                icon={Globe}
                                title="Global Compliance"
                                desc="Built-in tools to handle multi-currency accounting and international tax regulations with zero friction."
                            />
                            <FeatureCard
                                icon={Users}
                                title="Seamless Access"
                                desc="Granular multi-user access control. Assign roles, share reports, and comment directly on transactions."
                            />
                            <FeatureCard
                                icon={ShieldCheck}
                                title="Bank-Grade Security"
                                desc="Your data is encrypted end-to-end. We adhere to the strictest global financial security standards."
                            />
                            <FeatureCard
                                icon={ZapIcon}
                                title="API First Approach"
                                desc="Connect FinanceFlow with your existing stack. High-performance endpoints for custom automation."
                            />
                            <FeatureCard
                                icon={Clock}
                                title="Automated Reports"
                                desc="Schedule daily, weekly, or monthly reports delivered straight to your inbox. Never miss a beat."
                            />
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-32 px-4 relative overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-6xl mx-auto relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#22C55E] to-emerald-400 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />

                        <div className="relative rounded-[3rem] bg-gradient-to-br from-[#22C55E] to-[#16a34a] p-12 md:p-24 text-center overflow-hidden shadow-2xl shadow-[#22C55E]/20">
                            {/* Abstract Pattern overlay */}
                            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')" }} />

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="relative z-10"
                            >
                                <h2 className="text-4xl md:text-7xl font-black text-[#0A0E0B] mb-8 leading-[0.9] tracking-tight font-display">
                                    Ready to Elevate Your <br /> Financial Strategy?
                                </h2>
                                <p className="text-xl md:text-2xl font-bold text-[#0A0E0B]/70 max-w-2xl mx-auto mb-12">
                                    Join the leading companies already using FinanceFlow to navigate their financial future with confidence.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                    <Link href="/dashboard" className="flex items-center justify-center gap-3 rounded-2xl bg-[#0A0E0B] px-12 py-5 text-xl font-black text-white hover:bg-black transition-all hover:-translate-y-1 shadow-2xl active:scale-95">
                                        Join Now
                                        <ArrowRight size={24} />
                                    </Link>
                                    <button className="flex items-center justify-center rounded-2xl border-4 border-[#0A0E0B] bg-transparent px-12 py-5 text-xl font-bold text-[#0A0E0B] hover:bg-[#0A0E0B]/10 transition-all hover:-translate-y-1 active:scale-95">
                                        Contact Sales
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0E0B] py-12 px-4 transition-colors">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                        <div className="col-span-2 lg:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex items-center justify-center text-[#22C55E]">
                                    <Banknote size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">FinanceFlow</h3>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-[#94A3B8] max-w-xs mb-6">
                                Empowering enterprises with next-generation financial tools for a smarter, faster, and more secure future.
                            </p>
                            <div className="flex gap-4">
                                <FooterSocialIcon icon={ThumbsUp} />
                                <FooterSocialIcon icon={Share2} />
                                <FooterSocialIcon icon={Mail} />
                            </div>
                        </div>

                        <FooterColumn title="Product" links={['Features', 'Integrations', 'Pricing', 'Changelog']} />
                        <FooterColumn title="Company" links={['About Us', 'Careers', 'Blog', 'Contact']} />
                        <FooterColumn title="Legal" links={['Privacy Policy', 'Terms of Service', 'Cookie Policy']} />
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-slate-500 text-center md:text-left">
                            © 2026 FinanceFlow Inc. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-xs text-slate-500">
                            <span>English (US)</span>
                            <span>USD</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-[#274532] bg-white dark:bg-[#111613] p-8 shadow-sm hover:shadow-2xl hover:shadow-[#22C55E]/10 transition-all duration-500"
        >
            <div className="absolute top-0 right-0 -mt-10 -mr-10 size-32 rounded-full bg-[#22C55E]/10 blur-3xl group-hover:bg-[#22C55E]/20 transition-colors" />
            <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#22C55E]/10 text-[#22C55E] group-hover:scale-110 transition-transform">
                <Icon size={28} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{title}</h3>
            <p className="text-slate-600 dark:text-[#94A3B8] leading-relaxed text-lg">{desc}</p>
        </motion.div>
    );
}

function TestimonialCard({ name, role, company, content, avatar }: any) {
    return (
        <div className="inline-block w-[300px] md:w-[384px] p-6 md:p-10 rounded-[2.5rem] border border-slate-200 dark:border-[#274532] bg-white/50 dark:bg-[#111613]/50 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all duration-500 group">
            <div className="flex items-center gap-4 mb-8">
                <div className="size-14 rounded-2xl bg-gradient-to-br from-[#22C55E] to-emerald-500 flex items-center justify-center text-[#0A0E0B] font-black overflow-hidden shadow-lg p-0.5">
                    <div className="size-full bg-[#f6f8f7] dark:bg-[#0A0E0B] rounded-[0.8rem] flex items-center justify-center text-slate-900 dark:text-white">
                        <span className="text-xl">{avatar}</span>
                    </div>
                </div>
                <div>
                    <h4 className="font-black text-slate-900 dark:text-white leading-none mb-1.5 text-lg group-hover:text-[#22C55E] transition-colors">{name}</h4>
                    <p className="text-xs text-[#22C55E] font-black uppercase tracking-widest">{role} @ {company}</p>
                </div>
            </div>
            <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 font-medium leading-relaxed italic line-clamp-4">"{content}"</p>
            <div className="mt-8 flex text-[#22C55E] gap-1.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
        </div>
    );
}

const testimonials = [
    {
        name: "Sarah Chen",
        role: "CFO",
        company: "Nebula Tech",
        content: "The real-time forecasting has completely shifted how our executive board looks at monthly burn. It's indispensable.",
        avatar: "SC"
    },
    {
        name: "Marcus Thorne",
        role: "Director of Ops",
        company: "GreenFlow",
        content: "Finally, a finance tool that doesn't feel like it was built in 1995. The UI is fluid, fast, and actually enjoyable to use.",
        avatar: "MT"
    },
    {
        name: "Elena Rodriguez",
        role: "Founder",
        company: "Stark Labs",
        content: "FinanceFlow saved us 20+ hours a month on reconciliation. The AI categorization is scarily accurate.",
        avatar: "ER"
    },
    {
        name: "David Park",
        role: "Finance Manager",
        company: "Oasis Dev",
        content: "The reporting exports are clean and professional. Our investors have noticed the upgrade in our transparency.",
        avatar: "DP"
    }
];

function TrustedLogo({ icon: Icon, name }: any) {
    return (
        <div className="flex items-center gap-3 text-2xl font-black text-slate-400 dark:text-white/60 font-display">
            <Icon className="text-3xl text-[#22C55E]" /> {name}
        </div>
    );
}

function FooterColumn({ title, links }: any) {
    return (
        <div className="flex flex-col gap-5">
            <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-[0.2em]">{title}</h4>
            {links.map((link: string) => (
                <Link key={link} href="#" className="text-sm font-semibold text-slate-600 dark:text-[#94A3B8] hover:text-[#22C55E] transition-colors">
                    {link}
                </Link>
            ))}
        </div>
    );
}

function FooterSocialIcon({ icon: Icon }: any) {
    return (
        <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-[#22C55E] hover:bg-[#22C55E]/10 transition-all">
            <Icon size={20} />
        </Link>
    );
}
