'use client';

import React from 'react';
import Link from 'next/link';

export default function SignupPage() {
    return (
        <div className="bg-[#f6f8f7] dark:bg-[#0A0E0B] text-slate-900 dark:text-white min-h-screen flex flex-col antialiased selection:bg-[#22C55E] selection:text-white overflow-hidden font-mono">
            {/* Ambient Glow Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#22C55E]/10 rounded-full blur-[120px]"></div>
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1c3123]/40 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
            </div>

            {/* Main Layout */}
            <div className="relative z-10 flex flex-col items-center justify-center flex-grow p-4 md:p-8">
                {/* Navbar / Logo Area */}
                <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-white">
                        <div className="w-8 h-8 text-[#22C55E]">
                            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor"></path>
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold tracking-tight font-display">FinanceFlow</h2>
                    </div>
                    <a className="text-sm font-medium text-gray-400 hover:text-[#22C55E] transition-colors hidden sm:block font-display" href="#">Need help?</a>
                </div>

                {/* Signup Card */}
                <div className="glass-card w-full max-w-[480px] rounded-2xl p-8 sm:p-10 transform transition-all">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight font-display">Create Account</h1>
                        <p className="text-gray-400 text-sm font-display">Start your 14-day free enterprise trial</p>
                    </div>

                    {/* Form */}
                    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                        {/* Full Name */}
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-300 font-display" htmlFor="name">Full Name</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#22C55E] transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">person</span>
                                </div>
                                <input className="block w-full pl-10 pr-3 py-3 bg-[#1c3123] border border-[#376247] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E] transition-all font-mono text-sm" id="name" placeholder="John Doe" type="text" />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-300 font-display" htmlFor="email">Email</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#22C55E] transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">mail</span>
                                </div>
                                <input className="block w-full pl-10 pr-3 py-3 bg-[#1c3123] border border-[#376247] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E] transition-all font-mono text-sm" id="email" placeholder="name@enterprise.com" type="email" />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-300 font-display" htmlFor="password">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#22C55E] transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">lock</span>
                                </div>
                                <input className="block w-full pl-10 pr-10 py-3 bg-[#1c3123] border border-[#376247] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E] transition-all font-mono text-sm" id="password" placeholder="Create a password" type="password" />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-gray-500 hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                                </div>
                            </div>
                        </div>

                        {/* Get Started Button */}
                        <Link href="/dashboard" className="block w-full">
                            <button className="w-full flex items-center justify-center py-3.5 px-4 bg-[#22C55E] hover:bg-[#16a34a] text-black font-bold rounded-xl transition-all duration-200 shadow-[0_0_20px_rgba(33,197,93,0.3)] hover:shadow-[0_0_30px_rgba(33,197,93,0.5)] transform hover:-translate-y-0.5 font-display" type="submit">
                                Get Started
                            </button>
                        </Link>
                    </form>

                    {/* Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase font-display">
                            <span className="bg-[#15251b] px-4 text-gray-500 font-medium">Or sign up with</span>
                        </div>
                    </div>

                    {/* Social Logins */}
                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-sm font-medium transition-all group font-display">
                            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                            </svg>
                            Google
                        </button>
                        <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-sm font-medium transition-all group font-display">
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-white transition-colors" style={{ fontSize: '20px' }}>domain</span>
                            SSO
                        </button>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 text-center font-display">
                        <p className="text-sm text-gray-400">
                            Already have an account?
                            <Link href="/login" className="font-bold text-[#22C55E] hover:text-[#16a34a] transition-colors ml-1">Sign In</Link>
                        </p>
                    </div>
                </div>

                {/* Footer Text */}
                <div className="mt-8 text-xs text-gray-600 font-mono">
                    © 2026 FinanceFlow Enterprise. All rights reserved.
                </div>
            </div>
        </div>
    );
}
