'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Zap, Globe, Shield } from 'lucide-react';
import Link from 'next/link';

export default function PricingPage() {
    const plans = [
        {
            name: "Starter",
            price: "0",
            desc: "Perfect for individuals and side projects.",
            features: ["Up to 1,000 transactions", "Basic manual tagging", "Email support", "1 active budget"],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Pro",
            price: "49",
            desc: "For growing teams that need automation.",
            features: ["Unlimited transactions", "AI-powered automation", "Priority 24/7 support", "Unlimited budgets", "Multi-user access"],
            cta: "Start Free Trial",
            popular: true
        },
        {
            name: "Enterprise",
            price: "Custom",
            desc: "Custom solutions for global enterprises.",
            features: ["Everything in Pro", "Custom BI integration", "Dedicated account manager", "White-glove onboarding", "SLA guarantees"],
            cta: "Talk to Sales",
            popular: false
        }
    ];

    return (
        <main className="pt-32 pb-20 px-6 dark:bg-black min-h-screen">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight">
                        Simple, Honest <br />
                        <span className="text-[#22C55E]">Pricing for Everyone</span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto font-semibold">
                        Choose the plan that fits your current scale. No hidden fees, ever.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative flex flex-col p-10 rounded-[3rem] border transition-all ${plan.popular
                                    ? "border-[#22C55E] bg-[#f6f8f7] dark:bg-white/[0.03] shadow-2xl scale-105 z-10"
                                    : "border-slate-200 dark:border-white/5 bg-white dark:bg-white/[0.01]"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-[#22C55E] text-[#0A0E0B] px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                                    Most Popular
                                </div>
                            )}
                            <div className="mb-8">
                                <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-5xl font-black">$</span>
                                    <span className="text-7xl font-black tracking-tight">{plan.price}</span>
                                    {plan.price !== "Custom" && <span className="text-slate-500 font-bold">/mo</span>}
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 font-medium">{plan.desc}</p>
                            </div>

                            <div className="flex-grow flex flex-col gap-5 mb-10">
                                {plan.features.map((f, fi) => (
                                    <div key={fi} className="flex items-center gap-3">
                                        <div className="size-6 rounded-full bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E]">
                                            <Check size={14} strokeWidth={3} />
                                        </div>
                                        <span className="font-semibold text-slate-700 dark:text-slate-300">{f}</span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/dashboard"
                                className={`flex items-center justify-center gap-2 w-full py-5 rounded-2xl text-lg font-black transition-all ${plan.popular
                                        ? "bg-[#22C55E] text-[#0A0E0B] shadow-lg shadow-[#22C55E]/30"
                                        : "bg-slate-900 dark:bg-white/10 text-white"
                                    }`}
                            >
                                {plan.cta}
                                <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
