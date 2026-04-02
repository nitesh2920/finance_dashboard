import React from 'react';
import { PieChart as PieChartIcon, LayoutDashboard, ReceiptText, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useFinance } from '../../context/FinanceContext';

export function Sidebar() {
  const { activeTab, setActiveTab } = useFinance();

  const navItems = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Transactions', icon: ReceiptText },
    { label: 'Insights', icon: PieChartIcon },
  ];

  return (
    <aside className="w-64 border-r border-base-300 bg-base-100 hidden md:flex flex-col py-6 shadow-sm z-20">
      <div id="sidebar-logo" className="flex items-center gap-3 mb-10 px-6">
        <div className="h-10 w-10 rounded-xl bg-primary shadow-lg shadow-primary/30 text-primary-content flex items-center justify-center font-bold text-xl">
          F
        </div>
        <h2 className="text-xl font-bold tracking-tight text-base-content">FinDash</h2>
      </div>

      <div className="px-4 mb-4">
        <div className="text-xs font-semibold text-base-content/40 uppercase tracking-wider mb-2 px-2">Menu</div>
        <nav className="space-y-1">
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(item.label);
              }}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium cursor-pointer",
                activeTab === item.label
                  ? "bg-primary/10 text-primary" 
                  : "text-base-content/60 hover:text-base-content hover:bg-base-200"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      
      <div className="mt-auto px-4">
        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-base-content/60 hover:text-base-content hover:bg-base-200 transition-colors">
          <Settings className="h-4 w-4" />
          Settings
        </a>
      </div>
    </aside>
  );
}
