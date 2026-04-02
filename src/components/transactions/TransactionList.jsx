import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { useFinance } from '../../context/FinanceContext';
import { userRoles, CATEGORY_COLORS } from '../../data/mockData';
import { TransactionModal } from './TransactionModal';
import { exportToCSV, exportToJSON } from '../../lib/exportUtils';
import { Plus, Pencil, Trash2, Download } from 'lucide-react';

export function TransactionList() {
  const { transactions, role, deleteTransaction } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  
  const isAdmin = role === userRoles.ADMIN;

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTx(null);
    setIsModalOpen(true);
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

  return (
    <>
      <Card className="mt-6 flex-1 drop-shadow-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Transactions</CardTitle>
          <div className="flex items-center gap-2">
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-sm btn-outline gap-2 border-base-300 text-base-content/80">
                <Download className="h-4 w-4" /> Export
              </div>
              <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow-xl bg-base-100 border border-base-300 rounded-box w-40 mt-2">
                <li><a onClick={() => exportToCSV(transactions)}>Export CSV</a></li>
                <li><a onClick={() => exportToJSON(transactions)}>Export JSON</a></li>
              </ul>
            </div>
            
            {isAdmin ? (
              <Button size="sm" onClick={handleAdd} className="gap-2">
                <Plus className="h-4 w-4" /> Add Transaction
              </Button>
            ) : (
              <span className="text-xs text-base-content/50 italic px-2">Read Only Mode (Viewer)</span>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="px-0 py-0">
          <div className="overflow-x-auto">
            <table className="table w-full">
              {/* head */}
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
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-10 opacity-50">No transactions recorded.</td>
                  </tr>
                ) : transactions.map((tx) => {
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
