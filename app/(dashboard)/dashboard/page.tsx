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
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

export default function DashboardPage() {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex-1 flex flex-col bg-[#f6f8f7] dark:bg-[#0A0E0B] relative"
        >
            {/* Header */}
            <header className="w-full px-8 py-6 flex justify-between items-center sticky top-0 z-10 bg-[#f6f8f7]/80 dark:bg-[#0A0E0B]/80 backdrop-blur-md">
                <motion.div variants={itemVariants} className="flex flex-col gap-1">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">Dashboard</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-display">Overview of your financial performance</p>
                </motion.div>
                <motion.div variants={itemVariants} className="flex items-center gap-4">
                    <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-[#22C55E] transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="px-4 py-2 bg-[#22C55E] hover:bg-green-600 text-white text-sm font-medium rounded-lg shadow-lg shadow-[#22C55E]/25 transition-all flex items-center gap-2 font-display">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        New Transaction
                    </button>
                </motion.div>
            </header>

            <div className="px-8 pb-8 flex flex-col gap-6">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Total Balance */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        className="flex flex-col gap-3 rounded-xl p-6 bg-white dark:bg-[#141C16] border border-slate-200 dark:border-slate-800 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium font-display">Total Balance</p>
                            <div className="p-2 bg-slate-100 dark:bg-white/5 rounded-lg">
                                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">account_balance_wallet</span>
                            </div>
                        </div>
                        <div className="flex items-end justify-between">
                            <p className="text-slate-900 dark:text-white text-2xl font-bold font-mono tracking-tight">$1,245,300.50</p>
                            <div className="flex items-center gap-1 text-[#22C55E] bg-[#22C55E]/10 px-2 py-1 rounded text-xs font-medium font-display">
                                <span className="material-symbols-outlined text-[16px]">trending_up</span>
                                +12.5%
                            </div>
                        </div>
                    </motion.div>

                    {/* Monthly Income */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        className="flex flex-col gap-3 rounded-xl p-6 bg-white dark:bg-[#141C16] border border-slate-200 dark:border-slate-800 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium font-display">Monthly Income</p>
                            <div className="p-2 bg-slate-100 dark:bg-white/5 rounded-lg">
                                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">payments</span>
                            </div>
                        </div>
                        <div className="flex items-end justify-between">
                            <p className="text-slate-900 dark:text-white text-2xl font-bold font-mono tracking-tight">$85,200.00</p>
                            <div className="flex items-center gap-1 text-[#22C55E] bg-[#22C55E]/10 px-2 py-1 rounded text-xs font-medium font-display">
                                <span className="material-symbols-outlined text-[16px]">trending_up</span>
                                +5.2%
                            </div>
                        </div>
                    </motion.div>

                    {/* Monthly Expenses */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        className="flex flex-col gap-3 rounded-xl p-6 bg-white dark:bg-[#141C16] border border-slate-200 dark:border-slate-800 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium font-display">Monthly Expenses</p>
                            <div className="p-2 bg-slate-100 dark:bg-white/5 rounded-lg">
                                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">shopping_cart</span>
                            </div>
                        </div>
                        <div className="flex items-end justify-between">
                            <p className="text-slate-900 dark:text-white text-2xl font-bold font-mono tracking-tight">$42,150.00</p>
                            <div className="flex items-center gap-1 text-[#EF4444] bg-[#EF4444]/10 px-2 py-1 rounded text-xs font-medium font-display">
                                <span className="material-symbols-outlined text-[16px]">trending_down</span>
                                -2.1%
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Cash Flow Trend */}
                    <motion.div
                        variants={itemVariants}
                        className="lg:col-span-2 rounded-xl p-6 bg-white dark:bg-[#141C16] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-slate-900 dark:text-white text-lg font-semibold font-display">Cash Flow Trend</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-display">Income vs Expenses over the last 6 months</p>
                            </div>
                            <div className="flex gap-2">
                                <select className="bg-slate-100 dark:bg-white/5 border-none text-slate-700 dark:text-slate-300 text-sm rounded-lg py-1.5 px-3 focus:ring-1 focus:ring-[#22C55E] font-display">
                                    <option>Last 6 Months</option>
                                    <option>Last Year</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex-1 relative h-64 w-full">
                            {/* Custom Chart Drawing */}
                            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 300">
                                {/* Grid Lines */}
                                <line className="text-slate-400 dark:text-slate-600" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.1" x1="0" x2="800" y1="50" y2="50"></line>
                                <line className="text-slate-400 dark:text-slate-600" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.1" x1="0" x2="800" y1="125" y2="125"></line>
                                <line className="text-slate-400 dark:text-slate-600" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.1" x1="0" x2="800" y1="200" y2="200"></line>
                                <line className="text-slate-400 dark:text-slate-600" stroke="currentColor" strokeOpacity="0.1" x1="0" x2="800" y1="275" y2="275"></line>
                                {/* Income Gradient */}
                                <defs>
                                    <linearGradient id="incomeGradient" x1="0" x2="0" y1="0" y2="1">
                                        <stop offset="0%" stopColor="#22C55E" stopOpacity="0.2"></stop>
                                        <stop offset="100%" stopColor="#22C55E" stopOpacity="0"></stop>
                                    </linearGradient>
                                </defs>
                                {/* Income Path (Filled) */}
                                <motion.path
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                    d="M0 200 C 100 180, 150 100, 200 80 S 300 120, 400 60 S 550 90, 600 50 S 700 80, 800 40 V 300 H 0 Z"
                                    fill="url(#incomeGradient)"
                                ></motion.path>
                                {/* Income Line */}
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                    d="M0 200 C 100 180, 150 100, 200 80 S 300 120, 400 60 S 550 90, 600 50 S 700 80, 800 40"
                                    fill="none"
                                    stroke="#22C55E"
                                    strokeLinecap="round"
                                    strokeWidth="3"
                                ></motion.path>
                                {/* Expense Line */}
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
                                    d="M0 250 C 100 240, 150 200, 200 210 S 300 230, 400 190 S 550 220, 600 180 S 700 200, 800 170"
                                    fill="none"
                                    stroke="#EF4444"
                                    strokeDasharray="6 4"
                                    strokeLinecap="round"
                                    strokeWidth="3"
                                ></motion.path>
                            </svg>
                        </div>
                        <div className="flex justify-between mt-4 px-2 text-xs text-slate-500 dark:text-slate-400 font-medium font-mono">
                            <span>Jan</span>
                            <span>Feb</span>
                            <span>Mar</span>
                            <span>Apr</span>
                            <span>May</span>
                            <span>Jun</span>
                        </div>
                    </motion.div>

                    {/* Spending by Category */}
                    <motion.div
                        variants={itemVariants}
                        className="rounded-xl p-6 bg-white dark:bg-[#141C16] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col"
                    >
                        <h3 className="text-slate-900 dark:text-white text-lg font-semibold mb-6 font-display">Spending by Category</h3>
                        <div className="flex-1 flex flex-col items-center justify-center relative min-h-[220px]">
                            {/* Donut Chart Representation */}
                            <div className="relative size-48">
                                <svg className="size-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                                    {/* Ring Background */}
                                    <circle className="stroke-current text-slate-200 dark:text-slate-800" cx="18" cy="18" fill="none" r="16" strokeWidth="4"></circle>
                                    {/* Segment 1: Tech (40%) */}
                                    <motion.circle
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="stroke-current text-[#22C55E]" cx="18" cy="18" fill="none" r="16" strokeDasharray="40 100" strokeWidth="4"
                                    ></motion.circle>
                                    {/* Segment 2: Marketing (25%) */}
                                    <motion.circle
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 1, delay: 0.7 }}
                                        className="stroke-current text-blue-500" cx="18" cy="18" fill="none" r="16" strokeDasharray="25 100" strokeDashoffset="-40" strokeWidth="4"
                                    ></motion.circle>
                                    {/* Segment 3: Ops (20%) */}
                                    <motion.circle
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 1, delay: 0.9 }}
                                        className="stroke-current text-yellow-500" cx="18" cy="18" fill="none" r="16" strokeDasharray="20 100" strokeDashoffset="-65" strokeWidth="4"
                                    ></motion.circle>
                                    {/* Segment 4: Sales (15%) */}
                                    <motion.circle
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 1, delay: 1.1 }}
                                        className="stroke-current text-purple-500" cx="18" cy="18" fill="none" r="16" strokeDasharray="15 100" strokeDashoffset="-85" strokeWidth="4"
                                    ></motion.circle>
                                </svg>
                                {/* Center Text */}
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                    <motion.p
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 1.3 }}
                                        className="text-2xl font-bold text-slate-900 dark:text-white font-mono"
                                    >100%</motion.p>
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 1.5 }}
                                        className="text-xs text-slate-500 dark:text-slate-400 font-display"
                                    >Total Spend</motion.p>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div className="flex items-center gap-2">
                                <div className="size-3 rounded-full bg-[#22C55E]"></div>
                                <span className="text-sm text-slate-600 dark:text-slate-300 font-display">Tech</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="size-3 rounded-full bg-blue-500"></div>
                                <span className="text-sm text-slate-600 dark:text-slate-300 font-display">Marketing</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="size-3 rounded-full bg-yellow-500"></div>
                                <span className="text-sm text-slate-600 dark:text-slate-300 font-display">Operations</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="size-3 rounded-full bg-purple-500"></div>
                                <span className="text-sm text-slate-600 dark:text-slate-300 font-display">Sales</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Recent Transactions Table */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col gap-4 rounded-xl bg-white dark:bg-[#141C16] border border-slate-200 dark:border-slate-800 shadow-sm p-6"
                >
                    <div className="flex items-center justify-between">
                        <h3 className="text-slate-900 dark:text-white text-lg font-semibold font-display">Recent Transactions</h3>
                        <button className="text-sm font-medium text-[#22C55E] hover:text-green-400 transition-colors font-display">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-800">
                                    <th className="py-4 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-display">Transaction</th>
                                    <th className="py-4 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-display">Date</th>
                                    <th className="py-4 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-display">Category</th>
                                    <th className="py-4 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-display">Status</th>
                                    <th className="py-4 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right font-display">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {[
                                    { name: "AWS Service Charge", date: "Oct 24, 2023", category: "Technology", status: "Completed", amount: "-$2,450.00", icon: "cloud_circle", type: "tech" },
                                    { name: "Shopify Payout", date: "Oct 23, 2023", category: "Sales", status: "Completed", amount: "+$8,240.50", icon: "storefront", type: "sales" },
                                    { name: "Delta Airlines", date: "Oct 22, 2023", category: "Travel", status: "Pending", amount: "-$845.20", icon: "flight", type: "travel" },
                                    { name: "Fiverr Freelance", date: "Oct 20, 2023", category: "Outsourcing", status: "Completed", amount: "-$350.00", icon: "groups", type: "outsourcing" }
                                ].map((tx, idx) => (
                                    <motion.tr
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 + idx * 0.1 }}
                                        className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors border-b border-slate-100 dark:border-slate-800/50"
                                    >
                                        <td className="py-4 px-2">
                                            <div className="flex items-center gap-3">
                                                <div className="size-10 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300">
                                                    <span className="material-symbols-outlined text-[20px]">{tx.icon}</span>
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white font-display">{tx.name}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-display">Recurring</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-2 text-slate-600 dark:text-slate-300 font-mono">{tx.date}</td>
                                        <td className="py-4 px-2">
                                            <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset font-display ${tx.type === 'tech' ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 ring-blue-700/10 dark:ring-blue-400/20' :
                                                tx.type === 'sales' ? 'bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 ring-purple-700/10 dark:ring-purple-400/20' :
                                                    tx.type === 'travel' ? 'bg-yellow-50 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 ring-yellow-700/10 dark:ring-yellow-400/20' :
                                                        'bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-400 ring-pink-700/10 dark:ring-pink-400/20'
                                                }`}>
                                                {tx.category}
                                            </span>
                                        </td>
                                        <td className="py-4 px-2">
                                            <div className="flex items-center gap-2">
                                                <div className={`size-2 rounded-full ${tx.status === 'Completed' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                                                <span className="text-slate-600 dark:text-slate-300 font-display">{tx.status}</span>
                                            </div>
                                        </td>
                                        <td className={`py-4 px-2 text-right font-medium font-mono ${tx.amount.startsWith('+') ? 'text-[#22C55E]' : 'text-slate-900 dark:text-white'}`}>
                                            {tx.amount}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
