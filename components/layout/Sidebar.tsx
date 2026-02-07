'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { href: '/transactions', label: 'Transactions', icon: 'credit_card' },
    { href: '/reports', label: 'Reports', icon: 'pie_chart' },
    { href: '/budgets', label: 'Budget', icon: 'account_balance_wallet' },
  ];

  const secondaryLinks = [
    { href: '/settings', label: 'Settings', icon: 'settings' },
    { href: '/help', label: 'Help', icon: 'help' },
  ];

  const getLinkClass = (href: string) => {
    const isActive = pathname === href;
    return `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${isActive
      ? 'bg-[#22C55E] text-white shadow-lg shadow-[#22C55E]/20'
      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/5'
      }`;
  };

  return (
    <div className="flex h-full w-64 flex-col bg-[#f6f8f7] dark:bg-[#141C16] border-r border-slate-200 dark:border-slate-800">
      <div className="flex flex-col h-full p-4">
        {/* Logo */}
        <div className="flex items-center justify-between gap-3 px-2 py-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 bg-[#22C55E]/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#22C55E]">account_balance</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-900 dark:text-white text-base font-bold leading-normal font-display">FinanceFlow</h1>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal font-display">Enterprise</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          )}
        </div>
        {/* Navigation */}
        <div className="flex flex-col gap-1 flex-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={getLinkClass(link.href)}>
              <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{link.icon}</span>
              <span className="text-sm font-medium leading-normal font-display">{link.label}</span>
            </Link>
          ))}
          <div className="my-2 border-t border-slate-200 dark:border-slate-800"></div>
          {secondaryLinks.map((link) => (
            <Link key={link.href} href={link.href} className={getLinkClass(link.href)}>
              <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{link.icon}</span>
              <span className="text-sm font-medium leading-normal font-display">{link.label}</span>
            </Link>
          ))}
        </div>
        {/* User Profile */}
        <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 px-2">
            <div className="bg-center bg-no-repeat bg-cover rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAz8IF4JG1BlT-pvLlzQ0TmBBzP1JF1C4Cp9AL3AMk03cQM3jmpQ5CCYMcyASm1kyeHvb2UGghNT2gUNVl9LqKAuh5Gt9I5ICqaW2DFv4FWmDT1I_VOFO0DxV3Zyw5i0c5qzzYuxKS828BAHAktR5asXsLJTQEzBiP4M3cvKVD7MbzvDtaTs39hfH-vpXG_pUg9uK6zclI4Ko7en8lh3zee2YR5OAeiKu9wb7cOHZgkW6zgCOUT2NXlp9Hd4WKeuzA8XJfgauZ979UX")' }}></div>
            <div className="flex flex-col overflow-hidden">
              <p className="text-slate-900 dark:text-white text-sm font-medium truncate font-display">Alex Morgan</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs truncate font-display">Financial Manager</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
