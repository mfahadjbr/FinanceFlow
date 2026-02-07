'use client';

import { Sidebar } from "@/components/layout/Sidebar";
import PageTransition from "@/app/components/PageTransition";
import React from 'react';
import { motion } from 'framer-motion';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#0A0E0B]">
            {/* Sidebar Overlay for mobile */}
            {isSidebarOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-50 lg:relative lg:block transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <Sidebar onClose={() => setIsSidebarOpen(false)} />
            </div>

            <main className="flex-1 flex flex-col h-full relative overflow-hidden">
                {/* Mobile Header Toggle */}
                <div className="lg:hidden px-6 py-4 flex items-center justify-between border-b border-white/5 bg-[#0A0E0B]/80 backdrop-blur-md sticky top-0 z-30">
                    <div className="flex items-center gap-2">
                        <div className="bg-[#22C55E]/20 p-2 rounded-lg">
                            <span className="material-symbols-outlined text-[#22C55E]">account_balance</span>
                        </div>
                        <span className="text-white font-bold font-display">FinanceFlow</span>
                    </div>
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 text-white/70 hover:text-white transition-colors"
                    >
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <PageTransition>
                        {children}
                    </PageTransition>
                </div>
            </main>
        </div>
    );
}
