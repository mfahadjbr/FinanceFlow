'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1, y: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

export default function BudgetsPage() {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex-1 p-4 md:p-8 pb-20 bg-[#f6f8f7] dark:bg-[#0A0E0B]"
        >
            <div className="max-w-6xl mx-auto flex flex-col gap-8">
                {/* Page Hero */}
                <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-end gap-4">
                    <div className="space-y-2">
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display">Budget Tracking &amp; Goals</h1>
                        <p className="text-slate-500 dark:text-[#94A3B8] max-w-2xl font-display">Manage department spending, track real-time expenses against limits, and monitor progress toward long-term financial targets.</p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-[#22C55E] hover:bg-[#16A34A] text-slate-900 font-bold py-2.5 px-5 rounded-lg shadow-lg shadow-[#22C55E]/20 transition-all flex items-center gap-2 font-display"
                    >
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        New Budget
                    </motion.button>
                </motion.div>

                {/* Total Budget Overview */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-[#122017] border border-slate-200 dark:border-[#274532] rounded-2xl p-6 shadow-sm">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-[#22C55E]/10 p-2 rounded-lg text-[#22C55E]">
                                    <span className="material-symbols-outlined">monitoring</span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500 dark:text-[#94A3B8] font-display">Total Budget Utilized</p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono">$65,000 <span className="text-sm font-normal text-slate-500 dark:text-[#94A3B8] font-display">of $100,000</span></p>
                                </div>
                            </div>
                            <span className="text-3xl font-bold text-[#22C55E] font-mono">65%</span>
                        </div>
                        <div className="relative w-full h-4 bg-slate-100 dark:bg-black/40 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "65%" }}
                                transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                                className="absolute top-0 left-0 h-full bg-[#22C55E] rounded-full"
                            ></motion.div>
                            {/* Markers */}
                            <div className="absolute top-0 bottom-0 w-0.5 bg-white/30" style={{ left: '25%' }}></div>
                            <div className="absolute top-0 bottom-0 w-0.5 bg-white/30" style={{ left: '50%' }}></div>
                            <div className="absolute top-0 bottom-0 w-0.5 bg-white/30" style={{ left: '75%' }}></div>
                        </div>
                        <div className="flex justify-between text-xs text-slate-500 dark:text-[#94A3B8] font-medium font-mono">
                            <span>$0</span>
                            <span>$25k</span>
                            <span>$50k</span>
                            <span>$75k</span>
                            <span>$100k</span>
                        </div>
                    </div>
                </motion.div>

                {/* Category Budgets Grid */}
                <div className="space-y-5">
                    <motion.div variants={itemVariants} className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Category Budgets</h3>
                        <Link href="#" className="text-sm font-medium text-[#22C55E] hover:text-[#16A34A] flex items-center gap-1 font-display">
                            View All <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </Link>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { title: "Office Rent", tag: "Monthly Recurring", limit: "$15,000", spent: "$12,000", percent: "80%", icon: "apartment", color: "blue", status: "On Track" },
                            { title: "Software & SaaS", tag: "Licensing", limit: "$5,000", spent: "$4,850", percent: "97%", icon: "dns", color: "amber", status: "Warning" },
                            { title: "Marketing", tag: "Q3 Campaign", limit: "$20,000", spent: "$8,200", percent: "41%", icon: "campaign", color: "pink", status: "On Track" },
                            { title: "Hardware", tag: "Upgrades", limit: "$10,000", spent: "$2,100", percent: "21%", icon: "devices", color: "indigo", status: "On Track" },
                            { title: "Travel", tag: "Sales Trips", limit: "$3,000", spent: "$3,500", percent: "100%", icon: "flight", color: "red", status: "Over Budget" },
                            { title: "Utilities", tag: "Monthly", limit: "$1,200", spent: "$850", percent: "70%", icon: "bolt", color: "teal", status: "On Track" }
                        ].map((budget, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                                className="bg-white dark:bg-[#122017] border border-slate-200 dark:border-[#274532] rounded-xl p-5 hover:border-[#22C55E]/50 transition-colors group"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`bg-${budget.color}-100 dark:bg-${budget.color}-900/20 text-${budget.color}-600 dark:text-${budget.color}-400 p-2.5 rounded-lg`}>
                                            <span className="material-symbols-outlined">{budget.icon}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white font-display">{budget.title}</h4>
                                            <p className="text-xs text-slate-500 dark:text-[#94A3B8] font-display">{budget.tag}</p>
                                        </div>
                                    </div>
                                    <span className={`bg-${budget.status === 'On Track' ? 'green' : budget.status === 'Warning' ? 'amber' : 'red'}-100 text-${budget.status === 'On Track' ? 'green' : budget.status === 'Warning' ? 'amber' : 'red'}-700 dark:bg-${budget.status === 'On Track' ? 'green' : budget.status === 'Warning' ? 'amber' : 'red'}-900/30 dark:text-${budget.status === 'On Track' ? 'green' : budget.status === 'Warning' ? 'amber' : 'red'}-400 text-xs px-2 py-1 rounded-full font-bold font-display`}>
                                        {budget.status}
                                    </span>
                                </div>
                                <div className="mb-2 flex justify-between items-end">
                                    <span className="text-2xl font-bold text-slate-800 dark:text-slate-100 font-mono">{budget.spent}</span>
                                    <span className="text-xs text-slate-500 font-medium mb-1 font-display">Limit: {budget.limit}</span>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-black/40 rounded-full h-2 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: budget.percent }}
                                        transition={{ duration: 1, delay: 0.8 + idx * 0.1 }}
                                        className={`bg-${budget.color === 'amber' ? 'amber' : budget.color === 'red' ? 'red' : budget.color === 'pink' ? 'pink' : budget.color === 'indigo' ? 'indigo' : budget.color === 'teal' ? 'teal' : 'blue'}-500 h-2 rounded-full`}
                                    ></motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Financial Goals Section */}
                <div className="space-y-5 pb-8">
                    <motion.div variants={itemVariants} className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Financial Goals</h3>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-sm font-medium text-slate-500 hover:text-[#22C55E] flex items-center gap-1 font-display transition-colors"
                        >
                            <span className="material-symbols-outlined text-[18px]">add_circle</span> Add Goal
                        </motion.button>
                    </motion.div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {[
                            { title: "Emergency Fund", target: "$50,000", progress: "75%", growth: "+$2,500 this month", color: "#22C55E", sub: "On Track" },
                            { title: "New Equipment", target: "$15,000", progress: "45%", growth: "On track for Q4", color: "#f59e0b", sub: "Steady" },
                            { title: "Company Retreat", target: "$20,000", progress: "25%", growth: "Needs attention", color: "#ef4444", sub: "Slow" }
                        ].map((goal, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                className="bg-white dark:bg-[#122017] border border-slate-200 dark:border-[#274532] rounded-xl p-6 flex items-center gap-6"
                            >
                                <div className="relative size-20 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0" style={{ background: `conic-gradient(${goal.color} ${goal.progress}, transparent 0 100%)` }}>
                                    <div className="size-[68px] bg-white dark:bg-[#122017] rounded-full flex items-center justify-center">
                                        <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">{goal.progress}</span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1 text-slate-900 dark:text-white font-display">{goal.title}</h4>
                                    <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-2 font-display">Target: {goal.target}</p>
                                    <p className={`text-xs ${goal.color === '#ef4444' ? 'text-amber-500' : 'text-[#22C55E]'} font-medium font-display`}>{goal.growth}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
