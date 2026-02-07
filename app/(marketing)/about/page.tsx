'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, TrendingUp, Cpu, ShieldCheck, Heart } from 'lucide-react';

export default function AboutPage() {
    const stats = [
        { label: "Founded", value: "2024", icon: Globe },
        { label: "Active Users", value: "500K+", icon: Users },
        { label: "Processed Data", value: "$40B+", icon: TrendingUp },
        { label: "Uptime", value: "99.99%", icon: ShieldCheck }
    ];

    return (
        <main className="pt-32 pb-20 px-6 dark:bg-black min-h-screen">
            <div className="max-w-6xl mx-auto">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-32"
                >
                    <h1 className="text-5xl md:text-8xl font-black mb-10 tracking-tight leading-[0.9]">
                        Mission Driven <br />
                        <span className="text-[#22C55E]">Product Obsessed</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto font-semibold leading-relaxed">
                        We started FinanceFlow with a simple goal: humanize the high-frequency
                        data that drives the modern economy.
                    </p>
                </motion.div>

                {/* Grid Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-32">
                    {stats.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 text-center"
                        >
                            <div className="size-12 rounded-xl bg-[#22C55E]/10 text-[#22C55E] flex items-center justify-center mx-auto mb-6">
                                <s.icon size={24} />
                            </div>
                            <p className="text-3xl font-black mb-1">{s.value}</p>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{s.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Team / Story Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-black mb-8 font-display tracking-tight">Why we exist.</h2>
                        <div className="space-y-6 text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                            <p>
                                Finance has long been guarded by gatekeepers and legacy systems that speak
                                a language of exclusion. We believe data should be a tool for empowerment,
                                not a barrier to entry.
                            </p>
                            <p>
                                Our team of engineers, designers, and economists is building the bridge
                                between raw capital and strategic intelligence.
                            </p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-[#22C55E]/10 blur-3xl rounded-full" />
                        <div className="relative aspect-square rounded-[3.5rem] overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900 group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#22C55E]/20 to-transparent" />
                            <div className="size-full flex items-center justify-center">
                                <Heart size={120} className="text-[#22C55E] opacity-20 group-hover:scale-110 transition-transform duration-700" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
