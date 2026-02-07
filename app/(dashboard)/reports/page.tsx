'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const itemVariants: any = {
    hidden: { opacity: 0, y: 15 },
    visible: {
        opacity: 1, y: 0,
        transition: { duration: 0.4, ease: "easeOut" }
    }
};

const tableRowVariants: any = {
    hidden: { opacity: 0, x: -10 },
    visible: {
        opacity: 1, x: 0,
        transition: { duration: 0.3, ease: "easeOut" }
    }
};

export default function ReportsPage() {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex-1 flex flex-col relative"
        >
            {/* Header Area */}
            <motion.div variants={itemVariants} className="p-6 pb-2 md:p-8 md:pb-4 flex flex-col gap-6 flex-shrink-0">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white font-display">Financial Reports</h2>
                        <p className="text-[#6b7280] dark:text-[#92c9a6] text-base font-display">Detailed Profit &amp; Loss Statement for FY 2023 Q3</p>
                    </div>
                    {/* Actions */}
                    <div className="flex gap-3">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-2 px-4 h-10 rounded-lg bg-white dark:bg-[#162e21] border border-gray-200 dark:border-[#326746] hover:bg-gray-50 dark:hover:bg-[#1f402e] text-gray-700 dark:text-white text-sm font-semibold transition-colors font-display"
                        >
                            <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                            <span>Schedule Report</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-2 px-4 h-10 rounded-lg bg-[#11d459] hover:bg-[#0eb54b] text-white text-sm font-bold shadow-lg shadow-[#11d459]/20 transition-all font-display"
                        >
                            <span className="material-symbols-outlined text-[20px]">download</span>
                            <span>Export PDF</span>
                        </motion.button>
                    </div>
                </div>
                {/* Tabs */}
                <div className="flex gap-8 border-b border-gray-200 dark:border-[#326746] mt-4">
                    <a className="relative pb-4 px-2 text-[#11d459] font-bold text-sm font-display group" href="#">
                        P&amp;L Statement
                        <motion.span layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-[3px] bg-[#11d459] rounded-t-sm"></motion.span>
                    </a>
                    <a className="relative pb-4 px-2 text-[#6b7280] dark:text-[#92c9a6] hover:text-gray-900 dark:hover:text-white font-medium text-sm transition-colors font-display" href="#">
                        Tax Summary
                    </a>
                    <a className="relative pb-4 px-2 text-[#6b7280] dark:text-[#92c9a6] hover:text-gray-900 dark:hover:text-white font-medium text-sm transition-colors font-display" href="#">
                        Custom Reports
                    </a>
                </div>
            </motion.div>

            {/* Table Content Area */}
            <motion.div variants={itemVariants} className="flex-1 p-6 md:p-8 pt-0">
                <div className="bg-white dark:bg-[#162e21] border border-gray-200 dark:border-[#326746] rounded-xl overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[800px]">
                            <thead>
                                <tr className="bg-gray-50 dark:bg-[#193323] border-b border-gray-200 dark:border-[#326746]">
                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#6b7280] dark:text-gray-300 w-1/3 font-display">Line Item</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#6b7280] dark:text-gray-300 font-display">Current Period</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#6b7280] dark:text-gray-300 font-display">Previous Period</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#6b7280] dark:text-gray-300 font-display">Variance ($)</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#6b7280] dark:text-gray-300 w-32 font-display">Variance (%)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-[#326746] text-sm">
                                {[
                                    { type: 'header', label: 'Total Revenue', current: '$1,250,000', previous: '$1,100,000', variance: '+$150,000', percent: '+13.6%', status: 'up' },
                                    { type: 'sub', label: 'Product Sales', current: '$950,000', previous: '$820,000', variance: '+$130,000', percent: '+15.8%', status: 'up' },
                                    { type: 'sub', label: 'Services', current: '$300,000', previous: '$280,000', variance: '+$20,000', percent: '+7.1%', status: 'up' },
                                    { type: 'header', label: 'Cost of Goods Sold', current: '$450,000', previous: '$420,000', variance: '+$30,000', percent: '+7.1%', status: 'down' },
                                    { type: 'total', label: 'Gross Profit', current: '$800,000', previous: '$680,000', variance: '+$120,000', percent: '+17.6%', status: 'up' },
                                    { type: 'header', label: 'Operating Expenses', current: '$350,000', previous: '$340,000', variance: '+$10,000', percent: '+2.9%', status: 'down' },
                                    { type: 'net', label: 'Net Income', current: '$450,000', previous: '$340,000', variance: '+$110,000', percent: '+32.4%', status: 'up' },
                                ].map((row, idx) => (
                                    <motion.tr
                                        key={idx}
                                        variants={tableRowVariants}
                                        className={`transition-colors ${row.type === 'header' ? 'bg-gray-50/50 dark:bg-white/5' :
                                                row.type === 'total' ? 'bg-gray-100 dark:bg-[#1f402e]/50 border-t border-gray-200 dark:border-[#326746]' :
                                                    row.type === 'net' ? 'bg-gray-100 dark:bg-[#193323] border-t-2 border-[#11d459]' :
                                                        'hover:bg-gray-50 dark:hover:bg-[#1f402e]'
                                            }`}
                                    >
                                        <td className={`px-6 py-4 font-display ${row.type === 'header' ? 'font-bold text-gray-900 dark:text-white flex items-center gap-2' :
                                                row.type === 'sub' ? 'pl-12 text-gray-600 dark:text-gray-300' :
                                                    row.type === 'total' ? 'font-black text-gray-900 dark:text-white text-base' :
                                                        'font-black text-gray-900 dark:text-white text-lg flex items-center gap-2'
                                            }`}>
                                            {row.type === 'header' && <span className="material-symbols-outlined text-[#11d459] text-lg">expand_more</span>}
                                            {row.label}
                                        </td>
                                        <td className={`px-6 py-4 text-right font-mono ${row.type === 'net' ? 'font-black text-lg' : row.type === 'total' ? 'font-black text-base' : row.type === 'header' ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}>{row.current}</td>
                                        <td className={`px-6 py-4 text-right font-mono ${row.type === 'net' ? 'font-bold text-base' : 'text-[#6b7280] dark:text-[#92c9a6] font-medium'}`}>{row.previous}</td>
                                        <td className={`px-6 py-4 text-right font-mono font-medium ${row.status === 'up' ? 'text-green-600 dark:text-[#11d459]' : 'text-red-500'}`}>{row.variance}</td>
                                        <td className="px-6 py-4 text-right">
                                            {row.type === 'net' ? (
                                                <div className="flex justify-end">
                                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500 dark:bg-[#11d459] text-white dark:text-[#102217] font-black text-sm shadow-md shadow-green-500/20 dark:shadow-[#11d459]/30 font-display">
                                                        <span className="material-symbols-outlined text-[18px]">rocket_launch</span>
                                                        {row.percent}
                                                    </div>
                                                </div>
                                            ) : row.type === 'total' ? (
                                                <span className="inline-flex items-center px-3 py-1 rounded-lg text-sm font-bold bg-green-100 dark:bg-[#11d459] text-green-800 dark:text-[#102217] shadow-sm font-display">
                                                    <span className="material-symbols-outlined text-[16px] mr-1">trending_up</span>
                                                    {row.percent}
                                                </span>
                                            ) : (
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-display ${row.status === 'up' ? 'bg-green-100 dark:bg-[#11d459]/20 text-green-800 dark:text-[#11d459]' :
                                                        'bg-red-100 dark:bg-red-500/20 text-red-800 dark:text-red-400'
                                                    }`}>
                                                    {row.percent}
                                                </span>
                                            )}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* Footer / Pagination */}
                <motion.div variants={itemVariants} className="flex items-center justify-between mt-4 text-sm text-[#6b7280] dark:text-[#92c9a6]">
                    <p className="font-display">Showing FY 2023 Q3 Data. Last updated 2 hours ago.</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-white/10 transition-colors disabled:opacity-50 font-display" disabled>Previous</button>
                        <button className="px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-white/10 transition-colors font-display">Next</button>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
