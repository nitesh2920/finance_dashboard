import { PieChart as PieChartIcon, LayoutDashboard, ReceiptText, Settings, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useFinance } from '../../context/FinanceContext';

export function Sidebar() {
  const { activeTab, setActiveTab, isSidebarOpen, setIsSidebarOpen } = useFinance();

  const navItems = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Transactions', icon: ReceiptText },
    { label: 'Insights', icon: PieChartIcon },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-base-300/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed md:sticky top-0 left-0 h-screen w-64 border-r border-base-300 bg-base-100 flex flex-col py-6 shadow-sm z-50 transition-transform duration-300 ease-in-out md:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="flex items-center justify-between mb-10 px-6">
          <div id="sidebar-logo" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary shadow-lg shadow-primary/30 text-primary-content flex items-center justify-center font-bold text-xl">
              F
            </div>
            <h2 className="text-xl font-bold tracking-tight text-base-content">FinDash</h2>
          </div>
          <button 
            className="md:hidden p-2 hover:bg-base-200 rounded-lg text-base-content/60"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 mb-4 flex-1">
          <div className="text-xs font-semibold text-base-content/40 uppercase tracking-wider mb-2 px-2">Menu</div>
          <nav className="space-y-1">
            {navItems.map((item, index) => (
              <a
                key={index}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab(item.label);
                  setIsSidebarOpen(false); // Auto-close on mobile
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
        
        <div className="px-4">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-base-content/60 hover:text-base-content hover:bg-base-200 transition-colors">
            <Settings className="h-4 w-4" />
            Settings
          </a>
        </div>
      </aside>
    </>
  );
}
