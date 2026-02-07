'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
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

export default function SettingsPage() {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex-1 bg-slate-50 dark:bg-[#0A0E0B] p-4 lg:p-10"
        >
            <div className="mx-auto max-w-5xl">
                {/* Page Header */}
                <motion.div variants={itemVariants} className="mb-8">
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2 font-display">Settings &amp; Configuration</h1>
                    <p className="text-slate-500 dark:text-[#94A3B8] font-display">Manage your company details and preferences</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Settings Navigation Card */}
                    <motion.div variants={itemVariants} className="lg:col-span-3">
                        <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 lg:gap-1 p-1 bg-white dark:bg-[#0A0E0B] rounded-xl lg:bg-transparent dark:lg:bg-transparent">
                            <a className="flex items-center whitespace-nowrap gap-3 px-4 py-3 rounded-lg bg-[#22C55E] text-slate-900 font-bold shadow-sm font-display transition-all" href="#">
                                <span className="material-symbols-outlined text-[20px]">tune</span>
                                General
                            </a>
                            <a className="flex items-center whitespace-nowrap gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#122017] hover:text-slate-900 dark:hover:text-white transition-all font-medium font-display" href="#">
                                <span className="material-symbols-outlined text-[20px]">lock</span>
                                Security
                            </a>
                            <a className="flex items-center whitespace-nowrap gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#122017] hover:text-slate-900 dark:hover:text-white transition-all font-medium font-display" href="#">
                                <span className="material-symbols-outlined text-[20px]">integration_instructions</span>
                                Integrations
                            </a>
                            <a className="flex items-center whitespace-nowrap gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#122017] hover:text-slate-900 dark:hover:text-white transition-all font-medium font-display" href="#">
                                <span className="material-symbols-outlined text-[20px]">group</span>
                                Team
                            </a>
                            <a className="flex items-center whitespace-nowrap gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#122017] hover:text-slate-900 dark:hover:text-white transition-all font-medium font-display" href="#">
                                <span className="material-symbols-outlined text-[20px]">credit_card</span>
                                Billing
                            </a>
                        </nav>
                    </motion.div>

                    {/* Main Form Area */}
                    <div className="lg:col-span-9 space-y-6">
                        {/* General Settings Card */}
                        <motion.div variants={itemVariants} className="rounded-2xl border border-slate-200 dark:border-[#274532] bg-white dark:bg-[#122017] p-6 lg:p-8 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 font-display">Company Profile</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-[#94A3B8] font-display">Company Name</label>
                                    <div className="relative">
                                        <input className="w-full rounded-lg border border-slate-300 dark:border-[#274532] bg-white dark:bg-[#0A0E0B] px-4 py-3 text-slate-900 dark:text-white focus:border-[#22C55E] focus:ring-[#22C55E] dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E] placeholder-slate-400 dark:placeholder-slate-600 font-display" type="text" defaultValue="FinanceFlow Inc." />
                                        <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400">business</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-[#94A3B8] font-display">Industry</label>
                                    <select className="w-full rounded-lg border border-slate-300 dark:border-[#274532] bg-white dark:bg-[#0A0E0B] px-4 py-3 text-slate-900 dark:text-white focus:border-[#22C55E] focus:ring-[#22C55E] dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E] font-display">
                                        <option>Financial Technology</option>
                                        <option>Healthcare</option>
                                        <option>Retail</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-[#94A3B8] font-display">Default Currency</label>
                                    <div className="relative">
                                        <select className="w-full rounded-lg border border-slate-300 dark:border-[#274532] bg-white dark:bg-[#0A0E0B] px-4 py-3 text-slate-900 dark:text-white focus:border-[#22C55E] focus:ring-[#22C55E] dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E] appearance-none font-display">
                                            <option >USD ($) - US Dollar</option>
                                            <option>EUR (€) - Euro</option>
                                            <option>GBP (£) - British Pound</option>
                                        </select>
                                        <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 pointer-events-none">expand_more</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-[#94A3B8] font-display">Fiscal Year Start</label>
                                    <div className="relative">
                                        <select className="w-full rounded-lg border border-slate-300 dark:border-[#274532] bg-white dark:bg-[#0A0E0B] px-4 py-3 text-slate-900 dark:text-white focus:border-[#22C55E] focus:ring-[#22C55E] dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E] appearance-none font-display">
                                            <option >January</option>
                                            <option>April</option>
                                            <option>July</option>
                                            <option>October</option>
                                        </select>
                                        <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 pointer-events-none">calendar_month</span>
                                    </div>
                                </div>
                            </div>
                            <div className="border-t border-slate-200 dark:border-[#274532] my-8"></div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 font-display">Preferences</h3>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-base font-medium text-slate-900 dark:text-white font-display">Dark Mode</span>
                                        <span className="text-sm text-slate-500 dark:text-[#94A3B8] font-display">Use the dark theme for the interface</span>
                                    </div>
                                    <button className="relative inline-flex h-7 w-12 items-center rounded-full bg-[#22C55E] transition-colors focus:outline-none focus:ring-2 focus:ring-[#22C55E] focus:ring-offset-2 dark:focus:ring-offset-[#122017]">
                                        <span className="translate-x-6 inline-block size-5 rounded-full bg-white shadow transform transition-transform"></span>
                                    </button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-base font-medium text-slate-900 dark:text-white font-display">Email Notifications</span>
                                        <span className="text-sm text-slate-500 dark:text-[#94A3B8] font-display">Receive weekly digests and alerts</span>
                                    </div>
                                    <button className="relative inline-flex h-7 w-12 items-center rounded-full bg-slate-200 dark:bg-[#0A0E0B] border border-slate-300 dark:border-[#274532] transition-colors focus:outline-none focus:ring-2 focus:ring-[#22C55E] focus:ring-offset-2 dark:focus:ring-offset-[#122017]">
                                        <span className="translate-x-1 inline-block size-5 rounded-full bg-white dark:bg-[#94A3B8] shadow transform transition-transform"></span>
                                    </button>
                                </div>
                            </div>
                            <div className="mt-10 flex justify-end">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="rounded-lg bg-[#22C55E] px-6 py-3 text-sm font-bold text-slate-900 hover:bg-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#22C55E] focus:ring-offset-2 dark:focus:ring-offset-[#122017] transition-all shadow-lg shadow-[#22C55E]/20 font-display"
                                >
                                    Save Changes
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Team Summary Card */}
                        <motion.div variants={itemVariants} className="rounded-2xl border border-slate-200 dark:border-[#274532] bg-white dark:bg-[#122017] p-6 lg:p-8 shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Team Members</h3>
                                    <p className="text-sm text-slate-500 dark:text-[#94A3B8] mt-1 font-display">People with access to this workspace</p>
                                </div>
                                <button className="text-[#22C55E] hover:text-[#16A34A] text-sm font-bold flex items-center gap-1 font-display">
                                    Manage Team <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </button>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { name: "Alex Morgan", role: "Administrator", status: "Active", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZomQ7bjavrNfvsjGaO70FIp3Gq25Q9N0vW5pU3oTkeUd-m6RSLLuFZK2BLv_fsZYmz3EZF5L7KmvmjuERtqBOuaKMWASccWBW0VwIAM15lD9ue12X2KxL3Jq8JsFX-jK0uAgUbzJF3UsSZmUpof0AXeRVvW4ROdZIptlbEifcz5T1hm2PgyNN9mqk6L3Q6vaPA8Y0Fowq2VXedS-ZAXST7a7GAVBLXjP8ICJiiWKq0TBnnJPYTG_5LGHSeFPwi7bv0_bVoOXcCv1N" },
                                    { name: "Sarah Jenkins", role: "Financial Analyst", status: "Active", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPEWlE0ANxeLcxsTvZ7Qw7rzq2gJNwaFVa6dJEKZvRj00pKvL4l3upuIK5031Gy-60qdcaY7iL00iMAMkMcglID9yFxYJC4tiNq6d3n9dZpcSLME-gIeG7WxMXwy3cBjdCLlBzkAnUNVrp-0j0zF25VMRSrRuzNcalSWkvMwlW6kaIcH39vBkjjNNSJq4M_rAXkzrKCMe-c0WLa3GsvyAL9_CddbOCt83nviWQls8t2vllI_6kMTQsgDEEE5lNFppoc5dSv989F0uJ" },
                                    { name: "Invite Pending...", role: "Viewer", status: "Pending", pending: true }
                                ].map((member, idx) => (
                                    <div key={idx} className={`flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#0A0E0B] border border-transparent hover:border-slate-200 dark:hover:border-[#274532] transition-all ${member.pending ? 'opacity-60' : ''}`}>
                                        <div className="flex items-center gap-4">
                                            {member.pending ? (
                                                <div className="flex items-center justify-center rounded-full size-10 bg-slate-200 dark:bg-[#274532] text-slate-500 dark:text-[#94A3B8]">
                                                    <span className="material-symbols-outlined">person_add</span>
                                                </div>
                                            ) : (
                                                <div className="bg-center bg-no-repeat bg-cover rounded-full size-10" style={{ backgroundImage: `url("${member.img}")` }}></div>
                                            )}
                                            <div>
                                                <p className="text-sm font-bold text-slate-900 dark:text-white font-display">{member.name}</p>
                                                <p className="text-xs text-slate-500 dark:text-[#94A3B8] font-display">{member.role}</p>
                                            </div>
                                        </div>
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium font-display ${member.status === 'Active' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'
                                            }`}>
                                            {member.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
