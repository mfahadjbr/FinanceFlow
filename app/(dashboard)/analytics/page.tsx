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

export default function AnalyticsPage() {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex-1 px-6 py-8 lg:px-40 lg:py-10 bg-[#0A0E0B]"
        >
            <div className="mx-auto max-w-7xl flex flex-col gap-8">
                {/* Title Section */}
                <motion.div variants={itemVariants} className="flex flex-col gap-2">
                    <h1 className="text-white text-4xl lg:text-5xl font-black tracking-tight font-display">Financial Analytics &amp; Forecasting</h1>
                    <p className="text-[#97c4a7] text-lg font-normal font-display">Deep dive into cash flow projections, spending patterns, and revenue streams.</p>
                </motion.div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: "Avg. Daily Spend", value: "$4,250", trend: "+12% vs last month", trendType: "up", icon: "payments" },
                        { label: "Runway", value: "14 Months", trend: "2 months added", trendType: "up", icon: "flight_takeoff" },
                        { label: "Net Burn", value: "$85.2k", trend: "+5% increase", trendType: "down", icon: "local_fire_department" },
                        { label: "Cash on Hand", value: "$1.2M", trend: "Stable", trendType: "neutral", icon: "account_balance_wallet" }
                    ].map((kpi, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                            className="glass-panel flex flex-col gap-2 rounded-xl p-6 hover:border-[#21c45d]/50 transition-colors bg-[rgba(39,69,50,0.3)] backdrop-blur-[10px] border border-[rgba(151,196,167,0.2)]"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-[#97c4a7]" style={{ fontSize: '20px' }}>{kpi.icon}</span>
                                <p className="text-[#97c4a7] text-sm font-medium uppercase tracking-wider font-display">{kpi.label}</p>
                            </div>
                            <p className="text-white text-3xl font-bold leading-tight font-display">{kpi.value}</p>
                            <div className={`flex items-center gap-1 text-sm font-medium font-display ${kpi.trendType === 'up' ? 'text-[#21c45d]' :
                                kpi.trendType === 'down' ? 'text-[#ef4444]' :
                                    'text-[#97c4a7]'
                                }`}>
                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                    {kpi.trendType === 'up' ? 'trending_up' : kpi.trendType === 'down' ? 'trending_up' : 'remove'}
                                </span>
                                <span>{kpi.trend}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Chart: Cash Flow Forecast */}
                <motion.div
                    variants={itemVariants}
                    className="glass-panel rounded-xl p-6 md:p-8 bg-[rgba(39,69,50,0.3)] backdrop-blur-[10px] border border-[rgba(151,196,167,0.2)]"
                >
                    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                        <div>
                            <h3 className="text-white text-xl font-bold mb-1 font-display">Cash Flow Forecast</h3>
                            <p className="text-[#97c4a7] text-sm font-display">Projected balance over the next 6 months based on historical data.</p>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <p className="text-white text-3xl font-bold font-display">$1.8M</p>
                            <span className="text-[#21c45d] text-sm font-bold bg-[#21c45d]/10 px-2 py-1 rounded font-display">Projected High</span>
                        </div>
                    </div>
                    <div className="relative w-full h-[300px]">
                        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 300">
                            {/* Gradient Definition */}
                            <defs>
                                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#21c45d" stopOpacity="0.3"></stop>
                                    <stop offset="100%" stopColor="#21c45d" stopOpacity="0"></stop>
                                </linearGradient>
                                <linearGradient id="confidenceBand" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#97c4a7" stopOpacity="0.1"></stop>
                                    <stop offset="100%" stopColor="#97c4a7" stopOpacity="0.05"></stop>
                                </linearGradient>
                            </defs>
                            {/* Grid Lines */}
                            <line stroke="#274532" strokeWidth="1" x1="0" x2="1000" y1="250" y2="250"></line>
                            <line stroke="#274532" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="1000" y1="175" y2="175"></line>
                            <line stroke="#274532" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="1000" y1="100" y2="100"></line>
                            <line stroke="#274532" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="1000" y1="25" y2="25"></line>

                            {/* Confidence Band (Area) */}
                            <motion.path
                                initial={{ opacity: 0, pathLength: 0 }}
                                animate={{ opacity: 1, pathLength: 1 }}
                                transition={{ duration: 1.5, delay: 0.5 }}
                                d="M0 220 C150 200, 300 180, 500 150 C700 120, 850 80, 1000 60 L1000 120 C850 140, 700 180, 500 210 C300 240, 150 240, 0 250 Z"
                                fill="url(#confidenceBand)"
                            ></motion.path>

                            {/* Main Data Line Area */}
                            <motion.path
                                initial={{ opacity: 0, pathLength: 0 }}
                                animate={{ opacity: 1, pathLength: 1 }}
                                transition={{ duration: 1.5, delay: 0.8 }}
                                d="M0 230 C150 210, 300 190, 500 160 C700 130, 850 90, 1000 80 L1000 300 L0 300 Z"
                                fill="url(#chartGradient)"
                            ></motion.path>

                            {/* Main Data Line Stroke */}
                            <motion.path
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1.5, delay: 0.8 }}
                                d="M0 230 C150 210, 300 190, 500 160 C700 130, 850 90, 1000 80"
                                fill="none"
                                stroke="#21c45d"
                                strokeLinecap="round"
                                strokeWidth="3"
                            ></motion.path>

                            {/* Points */}
                            <motion.circle
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 1.8 }}
                                cx="0" cy="230" fill="#122017" r="4" stroke="#21c45d" strokeWidth="2"
                            ></motion.circle>
                            <motion.circle
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 2 }}
                                cx="500" cy="160" fill="#122017" r="4" stroke="#21c45d" strokeWidth="2"
                            ></motion.circle>
                            <motion.circle
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 2.2 }}
                                cx="1000" cy="80" fill="#21c45d" r="6"
                            ></motion.circle>
                        </svg>
                        {/* Tooltip Mockup */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 2.5 }}
                            className="absolute top-[20%] right-0 transform translate-x-2 -translate-y-full bg-[#1a2c22] border border-[#21c45d]/30 p-2 rounded shadow-lg"
                        >
                            <p className="text-xs text-[#97c4a7] font-display">Proj. Balance</p>
                            <p className="text-white font-bold font-display">$1.82M</p>
                        </motion.div>
                    </div>
                    {/* X Axis Labels */}
                    <div className="flex justify-between mt-4 text-sm font-medium text-[#97c4a7] px-2 font-display">
                        <span>Nov</span>
                        <span>Dec</span>
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>Mar</span>
                        <span>Apr</span>
                    </div>
                </motion.div>

                {/* Breakdown Section: Two Bar Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Spending Categories */}
                    <motion.div
                        variants={itemVariants}
                        className="glass-panel rounded-xl p-6 flex flex-col gap-6 bg-[rgba(39,69,50,0.3)] backdrop-blur-[10px] border border-[rgba(151,196,167,0.2)]"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-white text-lg font-bold font-display">Top Spending Categories</h3>
                            <button className="text-[#21c45d] text-sm font-medium hover:underline font-display">View All</button>
                        </div>
                        {/* Chart Container */}
                        <div className="flex flex-col gap-5">
                            {[
                                { name: "Cloud Infrastructure", value: "$42,500", percent: "75%" },
                                { name: "Payroll & Benefits", value: "$128,000", percent: "90%" },
                                { name: "Marketing Ads", value: "$24,300", percent: "45%" },
                                { name: "SaaS Subscriptions", value: "$8,400", percent: "20%" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex flex-col gap-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-white font-medium font-display">{item.name}</span>
                                        <span className="text-[#97c4a7] font-display">{item.value}</span>
                                    </div>
                                    <div className="h-2 w-full bg-[#1a2c22] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: item.percent }}
                                            transition={{ duration: 1, delay: 1 + idx * 0.1 }}
                                            className="h-full bg-[#21c45d] rounded-full"
                                        ></motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Income Sources */}
                    <motion.div
                        variants={itemVariants}
                        className="glass-panel rounded-xl p-6 flex flex-col gap-6 bg-[rgba(39,69,50,0.3)] backdrop-blur-[10px] border border-[rgba(151,196,167,0.2)]"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-white text-lg font-bold font-display">Primary Income Sources</h3>
                            <button className="text-[#21c45d] text-sm font-medium hover:underline font-display">View All</button>
                        </div>
                        {/* Chart Container */}
                        <div className="flex flex-col gap-5">
                            {[
                                { name: "Enterprise Licensing", value: "$210,000", percent: "85%", color: "#10b981", shadow: true },
                                { name: "Consulting Services", value: "$45,000", percent: "40%", color: "#34d399", shadow: false },
                                { name: "Marketplace Fees", value: "$12,500", percent: "15%", color: "#6ee7b7", shadow: false },
                                { name: "Affiliate Revenue", value: "$5,200", percent: "8%", color: "#a7f3d0", shadow: false }
                            ].map((item, idx) => (
                                <div key={idx} className="flex flex-col gap-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-white font-medium font-display">{item.name}</span>
                                        <span className="text-[#97c4a7] font-display">{item.value}</span>
                                    </div>
                                    <div className="h-2 w-full bg-[#1a2c22] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: item.percent }}
                                            transition={{ duration: 1, delay: 1 + idx * 0.1 }}
                                            style={{ backgroundColor: item.color }}
                                            className={`h-full rounded-full ${item.shadow ? 'shadow-[0_0_10px_rgba(16,185,129,0.5)]' : ''}`}
                                        ></motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
