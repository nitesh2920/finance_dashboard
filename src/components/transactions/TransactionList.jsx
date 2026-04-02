import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { useFinance } from '../../context/FinanceContext';
import { userRoles, CATEGORY_COLORS } from '../../data/mockData';
import { TransactionModal } from './TransactionModal';
import { exportToCSV, exportToJSON } from '../../lib/exportUtils';
import { Plus, Pencil, Trash2, Download, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 8;

export function TransactionList() {
  const { transactions, role, deleteTransaction } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  const [currentPage, setCurrentPage] = useState(1);
  
  const isAdmin = role === userRoles.ADMIN;

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setFilterType('all');
    setFilterCategory('all');
    setDateRange('all');
    setStartDate('');
    setEndDate('');
  };

  const handleAdd = () => {
    setEditingTx(null);
    setIsModalOpen(true);
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

  const categories = Object.keys(CATEGORY_COLORS).filter(c => c !== 'Default');

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = (tx.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || tx.type === filterType;
    const matchesCategory = filterCategory === 'all' || tx.category === filterCategory;
    

    const txDate = new Date(tx.date);
    txDate.setHours(0,0,0,0);
    
    let matchesDate = true;
    const today = new Date();
    today.setHours(0,0,0,0);

    if (dateRange === '7days') {
      const sevenDaysAgo = new Date(today);
      sevenDaysAgo.setDate(today.getDate() - 7);
      matchesDate = txDate >= sevenDaysAgo;
    } else if (dateRange === '30days') {
      const thirtyDaysAgo = new Date(today);
      thirtyDaysAgo.setDate(today.getDate() - 30);
      matchesDate = txDate >= thirtyDaysAgo;
    } else if (dateRange === 'month') {
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      matchesDate = txDate >= startOfMonth;
    } else if (dateRange === 'year') {
      const startOfYear = new Date(today.getFullYear(), 0, 1);
      matchesDate = txDate >= startOfYear;
    } else if (dateRange === 'custom') {
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      if (start) start.setHours(0,0,0,0);
      if (end) end.setHours(23,59,59,999);
      matchesDate = (!start || txDate >= start) && (!end || txDate <= end);
    }

    return matchesSearch && matchesType && matchesCategory && matchesDate;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentTransactions = filteredTransactions.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterType, filterCategory, dateRange, startDate, endDate]);

  const hasActiveFilters = searchTerm !== '' || filterType !== 'all' || filterCategory !== 'all' || dateRange !== 'all' || startDate !== '' || endDate !== '';

  return (
    <>
      <Card id="transaction-section" className="mt-6 flex-1 drop-shadow-md">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <CardTitle>Recent Transactions</CardTitle>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={handleResetFilters} className="text-primary hover:bg-primary/10 transition-colors">
              Clear All Filters
            </Button>
          )}
        </CardHeader>
        
        <div id="table-filters" className="px-6 py-4 border-b border-base-300 bg-base-100/50 overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-between gap-4 min-w-max">
            <div className="flex items-center gap-3 flex-1">
              
              <div className="relative w-56">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-base-content/50" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="input input-sm w-full pl-9 bg-base-200 border-none focus:outline-none focus:ring-1 focus:ring-primary/50"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Type */}
              <select 
                className="select select-sm bg-base-200 border-none focus:outline-none focus:ring-1 focus:ring-primary/50 cursor-pointer"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              
             
              <select 
                className="select select-sm w-44 bg-base-200 border-none focus:outline-none focus:ring-1 focus:ring-primary/50 cursor-pointer"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select 
                className="select select-sm w-44 bg-base-200 border-none focus:outline-none focus:ring-1 focus:ring-primary/50 cursor-pointer"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="all">All Time</option>
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
                <option value="custom">Custom Range</option>
              </select>

              {dateRange === 'custom' && (
                <div className="flex items-center gap-2 animate-fade-in-up">
                  <input 
                    type="date" 
                    className="input input-sm bg-base-200 border-none focus:outline-none focus:ring-1 focus:ring-primary/50 w-36"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                  <span className="text-xs font-semibold opacity-30">to</span>
                  <input 
                    type="date" 
                    className="input input-sm bg-base-200 border-none focus:outline-none focus:ring-1 focus:ring-primary/50 w-36"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-sm btn-outline gap-2 border-base-300 text-base-content/80">
                  <Download className="h-4 w-4" /> Export
                </div>
                <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow-xl bg-base-100 border border-base-300 rounded-box w-40 mt-2">
                  <li><a className="cursor-pointer" onClick={() => exportToCSV(filteredTransactions)}>Export CSV</a></li>
                  <li><a className="cursor-pointer" onClick={() => exportToJSON(filteredTransactions)}>Export JSON</a></li>
                </ul>
              </div>
              
              {isAdmin && (
                <Button id="add-transaction-btn" size="sm" onClick={handleAdd} className="gap-2">
                  <Plus className="h-4 w-4" /> Add Transaction
                </Button>
              )}
            </div>
          </div>
        </div>
        
        <CardContent className="px-0 py-0">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead className="bg-base-200/50 text-base-content/60 border-y border-base-300">
                <tr>
                  <th className="font-semibold px-6">Date</th>
                  <th className="font-semibold">Description</th>
                  <th className="font-semibold">Category</th>
                  <th className="font-semibold text-right">Amount</th>
                  {isAdmin && <th className="font-semibold text-right px-6">Actions</th>}
                </tr>
              </thead>
              <tbody className="text-sm">
                {currentTransactions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-10 opacity-50">No transactions match your search.</td>
                  </tr>
                ) : currentTransactions.map((tx) => {
                  const colorHex = CATEGORY_COLORS[tx.category] || CATEGORY_COLORS.Default;
                  
                  return (
                  <tr key={tx.id} className="hover:bg-base-200/50 transition-colors border-b border-base-300 last:border-0">
                    <td className="px-6 whitespace-nowrap text-base-content/70">
                      {new Date(tx.date).toLocaleDateString()}
                    </td>
                    <td className="font-medium text-base-content whitespace-nowrap">
                      {tx.description}
                      <br/>
                      <span className="text-xs font-normal opacity-50 md:hidden">{tx.category}</span>
                    </td>
                    <td>
                      <span 
                        className="badge badge-sm font-bold border-0"
                        style={{ 
                          backgroundColor: `${colorHex}33`, 
                          color: colorHex
                        }}
                      >
                        {tx.category}
                      </span>
                    </td>
                    <td className={`text-right font-bold whitespace-nowrap ${
                      tx.type === 'income' ? 'text-success' : ''
                    }`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </td>
                    
                    {isAdmin && (
                      <td className="text-right px-6">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-base-300 text-base-content/70" onClick={() => handleEdit(tx)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-error/20 text-error" onClick={() => deleteTransaction(tx.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    )}
                  </tr>
                )})}
              </tbody>
            </table>
          </div>

      
          {totalPages > 1 && (
            <div className="px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-base-300 bg-base-100/30">
              <div className="text-sm text-base-content/60">
                Showing <span className="font-medium text-base-content">{startIndex + 1}</span> to <span className="font-medium text-base-content">{Math.min(startIndex + ITEMS_PER_PAGE, filteredTransactions.length)}</span> of <span className="font-medium text-base-content">{filteredTransactions.length}</span> entries
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <div className="flex items-center gap-1 mx-2">
                  <span className="text-sm font-medium">Page</span>
                  <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-sm font-bold min-w-[24px] text-center">
                    {currentPage}
                  </span>
                  <span className="text-sm font-medium">of {totalPages}</span>
                </div>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        transactionToEdit={editingTx}
      />
    </>
  );
}
