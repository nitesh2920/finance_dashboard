import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function LayoutWrapper({ children }) {
  return (
    <div className="flex h-screen bg-base-200 text-base-content overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
