import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { LayoutWrapper } from './LayoutWrapper';
import { SummaryCards } from '../dashboard/SummaryCards';
import { BalanceChart } from '../dashboard/BalanceChart';
import { SpendingBreakdown } from '../dashboard/SpendingBreakdown';
import { TransactionList } from '../transactions/TransactionList';
import { startTour } from '../../lib/tourUtils';

export function DashboardContent() {
  const { isLoading, activeTab } = useFinance();

  React.useEffect(() => {
    if (!isLoading && activeTab === 'Overview') {
      setTimeout(() => {
        startTour();
      }, 500);
    }
  }, [isLoading, activeTab]);

  if (isLoading) {
    return (
      <LayoutWrapper>
        <div className="space-y-6 opacity-60">
          <div className="flex flex-col gap-2 mb-8">
            <div className="skeleton h-8 w-48 rounded-lg bg-base-300"></div>
            <div className="skeleton h-4 w-64 rounded-lg bg-base-300"></div>
          </div>
          
          <div className="grid gap-4 md:grid-cols-3">
             <div className="skeleton h-32 w-full rounded-2xl bg-base-300"></div>
             <div className="skeleton h-32 w-full rounded-2xl bg-base-300"></div>
             <div className="skeleton h-32 w-full rounded-2xl bg-base-300"></div>
          </div>

          <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 mt-4">
            <div className="skeleton h-[350px] w-full rounded-2xl lg:col-span-2 bg-base-300"></div>
            <div className="skeleton h-[350px] w-full rounded-2xl lg:col-span-1 bg-base-300"></div>
          </div>

          <div className="skeleton h-[400px] w-full rounded-2xl mt-6 bg-base-300"></div>
        </div>
      </LayoutWrapper>
    );
  }

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        
        {activeTab === 'Overview' && (
          <div className="flex flex-col gap-1 animate-fade-in-up">
            <h2 className="text-2xl font-bold tracking-tight">Welcome back!</h2>
            <p className="text-base-content opacity-70">
              Here's an overview of your finances today.
            </p>
          </div>
        )}
        
        {activeTab === 'Overview' && (
          <div className="animate-fade-in-up delay-100">
            <SummaryCards />
          </div>
        )}
        
        {(activeTab === 'Overview' || activeTab === 'Insights') && (
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 mt-4 animate-fade-in-up delay-200">
            <BalanceChart />
            <SpendingBreakdown />
          </div>
        )}

        {(activeTab === 'Overview' || activeTab === 'Transactions') && (
          <div className="animate-fade-in-up delay-300">
            <TransactionList />
          </div>
        )}

      </div>
    </LayoutWrapper>
  );
}
