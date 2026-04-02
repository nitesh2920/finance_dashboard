import React, { useEffect, useState } from 'react';
import { Bell, Search, Moon, Sun } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { userRoles } from '../../data/mockData';
import { Button } from '../ui/Button';

export function Topbar() {
  const { role, setRole } = useFinance();
  const [theme, setTheme] = useState(localStorage.getItem('finDash_theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('finDash_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="h-[72px] bg-base-100/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30 border-b border-base-300/50">
      <div className="flex items-center md:hidden">
        <h2 className="font-bold text-lg text-base-content">FinDash</h2>
      </div>
      
      <div className="hidden md:flex items-center bg-base-200 px-4 py-2 rounded-xl w-64 border border-base-300">
        <Search className="h-4 w-4 text-base-content/40 mr-2" />
        <input 
          type="text" 
          placeholder="Search..." 
          className="bg-transparent border-none outline-none text-sm w-full text-base-content placeholder:text-base-content/40"
        />
      </div>

      <div className="flex items-center gap-3 md:gap-5 ml-auto">
        <div className="flex items-center bg-base-200 rounded-xl px-1 py-1 border border-base-300">
          <select 
            className="select select-sm select-ghost w-full focus:bg-transparent font-medium border-none pr-8 pl-3"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value={userRoles.VIEWER}>Viewer</option>
            <option value={userRoles.ADMIN}>Admin</option>
          </select>
        </div>

        <div className="divider divider-horizontal mx-0 h-6"></div>

        <Button variant="ghost" size="icon" className="rounded-full" onClick={toggleTheme}>
          {theme === 'dark' ? (
            <Sun className="h-5 w-5 text-warning" />
          ) : (
            <Moon className="h-5 w-5 text-primary" />
          )}
        </Button>
        
        <div className="h-9 w-9 rounded-full bg-linear-to-tr from-primary to-secondary ml-2 mr-1 cursor-pointer shadow-sm shadow-primary/20"></div>
      </div>
    </header>
  );
}
