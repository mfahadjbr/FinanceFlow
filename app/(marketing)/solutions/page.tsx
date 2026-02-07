'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Shield, Zap, TrendingUp, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import NextImage from 'next/image';

export default function SolutionsPage() {
    const solutions = [
        {
            title: "For Startups",
            desc: "Move fast without breaking your books. Automated burn-rate tracking and investor reports.",
            icon: Zap,
            benefits: ["Real-time Burn Tracking", "Investor Dashboard", "Seed-to-B Scaling"],
            color: "from-emerald-500 to-green-400",
            image: "https://images.unsplash.com/photo-1517502474097-f9b30659dadb?q=80&w=1000&auto=format&fit=crop"
        },
        {
            title: "For Scaleups",
            desc: "Consolidate multi-entity data and manage complex employee permissions with ease.",
            icon: TrendingUp,
            benefits: ["Multi-entity Support", "Advanced Permissions", "Custom Integrations"],
            color: "from-blue-600 to-emerald-400",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop"
        },
        {
            title: "For Enterprise",
            desc: "Bank-grade security meets high-performance BI for global financial operations.",
            icon: Shield,
            benefits: ["SOC2 Compliance", "Direct ERP Connect", "Dedicated Support"],
            color: "from-emerald-600 to-teal-500",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop"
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
                    <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tight leading-[0.9]">
                        Tailored for your <br />
                        <span className="text-[#22C55E]">Phase of Growth</span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto font-semibold">
                        Whether you're just starting or managing a global conglomerate,
                        we have the infrastructure to support you.
                    </p>
                </motion.div>

                <div className="space-y-12">
                    {solutions.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="group relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-12 md:p-16 rounded-[3.5rem] bg-[#f6f8f7] dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 overflow-hidden"
                        >
                            <div className="z-10">
                                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${s.color} text-white mb-8 shadow-xl`}>
                                    <s.icon size={32} />
                                </div>
                                <h2 className="text-4xl md:text-5xl font-black mb-6">{s.title}</h2>
                                <p className="text-xl text-slate-500 dark:text-slate-400 font-medium mb-10 leading-relaxed max-w-lg">
                                    {s.desc}
                                </p>
                                <div className="space-y-4 mb-10">
                                    {s.benefits.map((b, bi) => (
                                        <div key={bi} className="flex items-center gap-3">
                                            <div className="size-2 rounded-full bg-[#22C55E]" />
                                            <span className="font-bold text-slate-700 dark:text-slate-300">{b}</span>
                                        </div>
                                    ))}
                                </div>
                                <Link href="/dashboard" className="inline-flex items-center gap-2 text-xl font-black hover:text-[#22C55E] transition-colors">
                                    Explore Solution
                                    <ArrowRight size={24} />
                                </Link>
                            </div>
                            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-slate-900 group-hover:scale-[1.02] transition-transform duration-1000 shadow-2xl">
                                <NextImage
                                    src={s.image}
                                    alt={s.title}
                                    fill
                                    className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-1000"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-40 mix-blend-overlay`} />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />

                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="p-8 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500">
                                        <s.icon size={48} className="text-white" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
