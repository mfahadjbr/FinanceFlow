'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, Shield, Globe, Users, Database, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function FeaturesPage() {
    const features = [
        {
            icon: Activity,
            title: "Real-time Processing",
            desc: "Handle millions of transactions per second with sub-millisecond latency. Our engine is built for scale.",
            color: "text-blue-500",
            bg: "bg-blue-500/10"
        },
        {
            icon: Zap,
            title: "Smart Automation",
            desc: "Reduce manual work by 80% with our AI-driven rule engine. Automate reconciliation and tagging.",
            color: "text-emerald-500",
            bg: "bg-emerald-500/10"
        },
        {
            icon: Shield,
            title: "Financial Security",
            desc: "Bank-grade encryption and SOC2 compliance. Your data is protected by the most advanced security protocols.",
            color: "text-purple-500",
            bg: "bg-purple-500/10"
        },
        {
            icon: Globe,
            title: "Global Compliance",
            desc: "Multi-currency support and automated tax reporting for 50+ jurisdictions. Grow without legal friction.",
            color: "text-orange-500",
            bg: "bg-orange-500/10"
        },
        {
            icon: Users,
            title: "Team Collaboration",
            desc: "Granular permissions and real-time multiplayer editing. Work together on complex budgets and audits.",
            color: "text-rose-500",
            bg: "bg-rose-500/10"
        },
        {
            icon: Database,
            title: "Enterprise BI",
            desc: "Connect to your data warehouse with our native connectors. Transform raw data into strategic insights.",
            color: "text-cyan-500",
            bg: "bg-cyan-500/10"
        }
    ];

    return (
        <main className="pt-32 pb-20 px-6 dark:bg-black min-h-screen">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-24"
                >
                    <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight">
                        Powering the <br />
                        <span className="text-[#22C55E]">Next Gen of Finance</span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto font-semibold">
                        Every tool you need to manage assets, automate workflows, and scale your operations globally.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/5 bg-white dark:bg-white/[0.02] backdrop-blur-sm shadow-xl transition-all"
                        >
                            <div className={`size-16 rounded-2xl ${f.bg} ${f.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                <f.icon size={32} />
                            </div>
                            <h3 className="text-2xl font-black mb-4">{f.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="p-12 md:p-24 rounded-[3.5rem] bg-[#0A0E0B] text-center text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 size-96 bg-[#22C55E]/10 blur-[120px]" />
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to start?</h2>
                        <Link href="/dashboard" className="inline-flex items-center gap-2 bg-[#22C55E] text-[#0A0E0B] px-10 py-5 rounded-2xl text-xl font-black hover:scale-105 transition-transform">
                            Try FinanceFlow Free
                            <ArrowRight size={24} />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
