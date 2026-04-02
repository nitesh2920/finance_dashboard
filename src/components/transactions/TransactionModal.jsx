import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useFinance } from '../../context/FinanceContext';
import { userRoles } from '../../data/mockData';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export function TransactionModal({ isOpen, onClose, transactionToEdit }) {
  const { addTransaction, editTransaction } = useFinance();
  
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  useEffect(() => {
    if (transactionToEdit) {
      setFormData({ ...transactionToEdit });
    } else {
      setFormData({
        type: 'expense',
        amount: '',
        category: '',
        date: new Date().toISOString().split('T')[0],
        description: ''
      });
    }
  }, [transactionToEdit, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const submission = {
      ...formData,
      amount: parseFloat(formData.amount) || 0
    };

    if (transactionToEdit) {
      editTransaction(submission);
    } else {
      addTransaction(submission);
    }
    onClose();
  };

  const modalContent = (
    <dialog className={`modal ${isOpen ? 'modal-open z-9999' : ''}`}>
      <div className="modal-box bg-base-100 border border-base-300 shadow-xl rounded-2xl">
        <h3 className="font-bold text-lg mb-4 text-base-content">
          {transactionToEdit ? 'Edit Transaction' : 'Add New Transaction'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <div className="w-full">
              <label className="label text-xs font-semibold text-base-content/60 uppercase">Type</label>
              <select 
                className="select select-bordered w-full bg-base-200 cursor-pointer"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="w-full">
              <label className="label text-xs font-semibold text-base-content/60 uppercase">Date</label>
              <Input 
                type="date" 
                required
                className="bg-base-200"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="label text-xs font-semibold text-base-content/60 uppercase">Amount (₹)</label>
            <Input 
              type="number" 
              required
              min="0"
              step="0.01"
              className="bg-base-200"
              placeholder="e.g. 5000"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
            />
          </div>

          <div>
            <label className="label text-xs font-semibold text-base-content/60 uppercase">Category</label>
            <Input 
              type="text" 
              required
              className="bg-base-200"
              placeholder="e.g. Shopping, Salary, Housing"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            />
          </div>

          <div>
            <label className="label text-xs font-semibold text-base-content/60 uppercase">Description (Optional)</label>
            <Input 
              type="text" 
              className="bg-base-200"
              placeholder="Brief note about the transaction"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="modal-action mt-6">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="default" className="w-24">Save</Button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop" onClick={onClose}>
        <button>close</button>
      </form>
    </dialog>
  );

  // Use React Portal to attach the modal strictly to the document body, immune to any parent overflow constraints
  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }
  return null;
}
