import React, { useState, useEffect } from 'react';
import { Bell, Search, Moon, Sun, HelpCircle, Menu } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { userRoles } from '../../data/mockData';
import { Button } from '../ui/Button';
import { startTour } from '../../lib/tourUtils';

export function Topbar() {
  const { role, setRole, toggleSidebar } = useFinance();
  const [theme, setTheme] = useState(localStorage.getItem('finDash_theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('finDash_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="h-[72px] bg-base-100/80 backdrop-blur-md flex items-center justify-between px-4 md:px-6 sticky top-0 z-30 border-b border-base-300/50">
      <div className="flex items-center gap-3">
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden" 
          onClick={toggleSidebar}
        >
          <Menu className="h-6 w-6" />
        </Button>
        <h2 className="font-bold text-lg text-base-content md:hidden">FinDash</h2>
      </div>

      <div className="flex items-center gap-2 md:gap-5 ml-auto">
        <Button variant="ghost" size="icon" className="rounded-full opacity-60 hover:opacity-100 hidden sm:flex" onClick={startTour} title="Help / Take Tour">
          <HelpCircle className="h-5 w-5" />
        </Button>

        <div id="role-selector" className="flex items-center bg-base-200 rounded-xl px-1 py-1 border border-base-300 max-w-[120px] sm:max-w-none">
          <select 
            className="select select-sm select-ghost w-full focus:bg-transparent font-medium border-none pr-8 pl-2 sm:pl-3 cursor-pointer text-xs sm:text-sm"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value={userRoles.VIEWER}>Viewer</option>
            <option value={userRoles.ADMIN}>Admin</option>
          </select>
        </div>

        <div className="divider divider-horizontal mx-0 h-6 hidden xs:flex"></div>

        <Button variant="ghost" size="icon" className="rounded-full" onClick={toggleTheme}>
          {theme === 'dark' ? (
            <Sun className="h-5 w-5 text-warning" />
          ) : (
            <Moon className="h-5 w-5 text-primary" />
          )}
        </Button>
        
        <div className="dropdown dropdown-end ml-1 sm:ml-2 group">
          <div 
            tabIndex={0} 
            role="button" 
            className="h-8 w-8 sm:h-9 sm:w-9 rounded-full flex bg-blue-400 items-center justify-center text-primary-content font-bold shadow-sm shadow-primary/20 cursor-pointer text-xs sm:text-sm"
          >
            N
          </div>
        </div>
      </div>
    </header>
  );
}
