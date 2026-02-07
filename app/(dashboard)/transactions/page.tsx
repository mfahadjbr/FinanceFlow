'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const itemVariants: any = {
    hidden: { opacity: 0, y: 10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            ease: "easeOut"
        }
    }
};

export default function TransactionsPage() {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex-1 flex py-8 px-4 md:px-8 lg:px-10 bg-[#0A0E0B]"
        >
            <div className="flex-1 flex flex-col gap-6">
                {/* Page Header */}
                <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-white text-3xl md:text-4xl font-black leading-tight tracking-tight font-display">Transaction Ledger</h1>
                        <p className="text-[#94A3B8] text-base font-normal leading-normal font-display">View and manage all your financial activities in one place.</p>
                    </div>
                    <div className="flex gap-3">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-[#122017] border border-[#274532] text-white text-sm font-bold leading-normal hover:bg-[#274532] transition-colors shadow-sm font-display"
                        >
                            <span className="material-symbols-outlined text-lg">upload</span>
                            <span className="truncate">Import</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-[#22C55E] text-[#0A0E0B] text-sm font-bold leading-normal shadow-lg shadow-[#22C55E]/20 hover:brightness-110 transition-all font-display"
                        >
                            <span className="material-symbols-outlined text-lg">download</span>
                            <span className="truncate">Export Data</span>
                        </motion.button>
                    </div>
                </motion.div>

                {/* Filters & Search */}
                <motion.div variants={itemVariants} className="bg-[#122017] rounded-xl border border-[#274532] p-5 shadow-sm">
                    <div className="flex flex-col lg:flex-row gap-4 items-end">
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                            <label className="flex flex-col gap-1.5 w-full">
                                <span className="text-white text-sm font-medium font-display">Search</span>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">search</span>
                                    <input className="form-input flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-[#22C55E]/50 border border-[#274532] bg-[#0A0E0B] focus:border-[#22C55E] h-11 pl-10 pr-4 placeholder:text-[#94A3B8] text-sm font-normal transition-all font-display" placeholder="Search transactions, ID, or description..." />
                                </div>
                            </label>
                            <label className="flex flex-col gap-1.5 w-full">
                                <span className="text-white text-sm font-medium font-display">Date Range</span>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">calendar_today</span>
                                    <input className="form-input flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-[#22C55E]/50 border border-[#274532] bg-[#0A0E0B] focus:border-[#22C55E] h-11 pl-10 pr-4 placeholder:text-[#94A3B8] text-sm font-normal transition-all font-display" placeholder="Select Date Range" defaultValue="Oct 1, 2023 - Oct 31, 2023" />
                                </div>
                            </label>
                        </div>
                        <div className="flex flex-wrap gap-2 w-full lg:w-auto mt-2 lg:mt-0">
                            {[
                                { label: "Category", value: "All" },
                                { label: "Status", value: "All" },
                                { label: "Type", value: "All" }
                            ].map((filter, idx) => (
                                <button key={idx} className="flex h-11 items-center justify-between gap-2 rounded-lg bg-[#0A0E0B] border border-[#274532] px-3 min-w-[140px] hover:border-slate-600 transition-colors group">
                                    <div className="flex flex-col items-start">
                                        <span className="text-[10px] uppercase text-[#94A3B8] font-semibold tracking-wider font-display">{filter.label}</span>
                                        <span className="text-white text-sm font-medium leading-none font-display">{filter.value}</span>
                                    </div>
                                    <span className="material-symbols-outlined text-[#94A3B8] group-hover:text-white transition-colors">expand_more</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Table Container */}
                <motion.div variants={itemVariants} className="@container overflow-hidden rounded-xl border border-[#274532] bg-[#122017] shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-black/20 border-b border-[#274532]">
                                    <th className="p-4 w-12">
                                        <input className="rounded border-slate-600 bg-[#122017] text-[#22C55E] focus:ring-[#22C55E]/50 size-4" type="checkbox" />
                                    </th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#94A3B8] font-display">Date</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#94A3B8] font-display">Description</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#94A3B8] font-display">Category</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#94A3B8] font-display">Status</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#94A3B8] text-right font-display">Amount</th>
                                    <th className="p-4 w-12"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#274532]">
                                {[
                                    { date: "Oct 24, 2023", time: "10:42 AM", desc: "AWS Service Charge", id: "#INV-2023-001", cat: "Infrastructure", status: "Cleared", amount: "-$1,240.50", icon: "cloud", iconColor: "text-orange-400", bgColor: "bg-orange-900/30" },
                                    { date: "Oct 23, 2023", time: "09:15 AM", desc: "Stripe Payout", id: "#STR-8821", cat: "Revenue", status: "Cleared", amount: "+$15,400.00", icon: "payments", iconColor: "text-blue-400", bgColor: "bg-blue-900/30" },
                                    { date: "Oct 23, 2023", time: "08:00 AM", desc: "WeWork Rent", id: "Recurring Payment", cat: "Office", status: "Pending", amount: "-$4,500.00", icon: "apartment", iconColor: "text-purple-400", bgColor: "bg-purple-900/30" },
                                    { date: "Oct 22, 2023", time: "02:30 PM", desc: "Unknown Transaction", id: "Flagged for review", cat: "Uncategorized", status: "Flagged", amount: "-$125.00", icon: "warning", iconColor: "text-red-400", bgColor: "bg-red-900/10" },
                                    { date: "Oct 21, 2023", time: "06:15 PM", desc: "Uber Trip", id: "NYC Office to JFK", cat: "Travel", status: "Cleared", amount: "-$45.20", icon: "local_taxi", iconColor: "text-slate-300", bgColor: "bg-slate-700" },
                                    { date: "Oct 20, 2023", time: "11:00 AM", desc: "Apple Store", id: "New MacBook Pro M3", cat: "Equipment", status: "Cleared", amount: "-$2,199.00", icon: "laptop_mac", iconColor: "text-slate-300", bgColor: "bg-slate-700" }
                                ].map((tx, idx) => (
                                    <motion.tr
                                        key={idx}
                                        variants={itemVariants}
                                        whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                                        className="group transition-colors relative"
                                    >
                                        <td className="p-4">
                                            <input className="rounded border-slate-600 bg-[#122017] text-[#22C55E] focus:ring-[#22C55E]/50 size-4 opacity-0 group-hover:opacity-100 checked:opacity-100 transition-opacity" type="checkbox" />
                                        </td>
                                        <td className="p-4 whitespace-nowrap">
                                            <div className="flex flex-col">
                                                <span className="text-white text-sm font-medium font-display">{tx.date}</span>
                                                <span className="text-[#94A3B8] text-xs font-display">{tx.time}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`size-8 rounded-full ${tx.bgColor} flex items-center justify-center ${tx.iconColor}`}>
                                                    <span className="material-symbols-outlined text-lg">{tx.icon}</span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-white text-sm font-medium font-display">{tx.desc}</span>
                                                    <span className="text-[#94A3B8] text-xs font-display">{tx.id}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-200 border border-slate-700 font-display">
                                                {tx.cat}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border font-display ${tx.status === 'Cleared' ? 'bg-emerald-900/20 text-emerald-400 border-emerald-800/30' :
                                                tx.status === 'Pending' ? 'bg-amber-900/20 text-amber-400 border-amber-800/30' :
                                                    'bg-red-900/20 text-red-400 border-red-800/30'
                                                }`}>
                                                <span className={`size-1.5 rounded-full ${tx.status === 'Cleared' ? 'bg-emerald-500' :
                                                    tx.status === 'Pending' ? 'bg-amber-500 animate-pulse' :
                                                        'bg-red-500'
                                                    }`}></span>
                                                {tx.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <span className={`text-sm font-bold font-mono ${tx.amount.startsWith('+') ? 'text-[#22C55E]' : 'text-white'}`}>
                                                {tx.amount}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="text-slate-500 hover:text-white p-1 rounded hover:bg-white/10">
                                                <span className="material-symbols-outlined text-lg">more_vert</span>
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="flex items-center justify-between px-4 py-3 border-t border-[#274532] bg-[#122017]">
                        <div className="hidden sm:flex flex-1 items-center justify-between">
                            <div>
                                <p className="text-sm text-[#94A3B8] font-display">
                                    Showing <span className="font-medium">1</span> to <span className="font-medium">6</span> of <span className="font-medium">97</span> results
                                </p>
                            </div>
                            <div>
                                <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-sm">
                                    <button className="relative inline-flex items-center rounded-l-md px-2 py-2 text-[#94A3B8] ring-1 ring-inset ring-[#274532] hover:bg-white/5 focus:z-20 focus:outline-offset-0">
                                        <span className="sr-only">Previous</span>
                                        <span className="material-symbols-outlined text-lg">chevron_left</span>
                                    </button>
                                    <button aria-current="page" className="relative z-10 inline-flex items-center bg-[#22C55E] px-4 py-2 text-sm font-semibold text-[#0A0E0B] focus:z-20 font-display">1</button>
                                    <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-[#274532] hover:bg-white/5 focus:z-20 font-display">2</button>
                                    <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-[#274532] hover:bg-white/5 focus:z-20 font-display">3</button>
                                    <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-[#94A3B8] ring-1 ring-inset ring-[#274532] font-display">...</span>
                                    <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-[#274532] hover:bg-white/5 focus:z-20 font-display">10</button>
                                    <button className="relative inline-flex items-center rounded-r-md px-2 py-2 text-[#94A3B8] ring-1 ring-inset ring-[#274532] hover:bg-white/5 focus:z-20">
                                        <span className="sr-only">Next</span>
                                        <span className="material-symbols-outlined text-lg">chevron_right</span>
                                    </button>
                                </nav>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
