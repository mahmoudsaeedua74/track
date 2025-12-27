'use client';

import { useState, useEffect } from 'react';
import { Transaction } from '../types';
import { formatDate } from '../utils/dateUtils';

interface TransactionFormProps {
  selectedDate: Date;
  existingTransaction?: Transaction;
  onSave: (transaction: Transaction) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

export default function TransactionForm({
  selectedDate,
  existingTransaction,
  onSave,
  onDelete,
  onClose,
}: TransactionFormProps) {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (existingTransaction) {
      setAmount(existingTransaction.amount.toString());
      setNote(existingTransaction.note || '');
    } else {
      setAmount('');
      setNote('');
    }
  }, [existingTransaction]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum === 0) {
      return;
    }

    const transaction: Transaction = {
      id: existingTransaction?.id || `${formatDate(selectedDate)}-${Date.now()}-${Math.random()}`,
      date: formatDate(selectedDate),
      amount: amountNum,
      note: note.trim() || undefined,
    };

    onSave(transaction);
    onClose();
  };

  const dateString = selectedDate.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          {existingTransaction ? 'Edit Transaction' : 'Add Transaction'}
        </h2>
        <p className="text-sm text-gray-600 mb-4">{dateString}</p>
        
        {existingTransaction && (
          <div className="mb-4 p-3 bg-gray-50 rounded-md">
            <div className="text-sm text-gray-600">Current Amount:</div>
            <div className={`text-lg font-semibold ${existingTransaction.amount >= 0 ? 'text-green-600' : 'text-primary'}`}>
              ${existingTransaction.amount >= 0 ? '+' : ''}{existingTransaction.amount.toFixed(2)}
            </div>
            {existingTransaction.note && (
              <div className="text-sm text-gray-600 mt-2">
                Note: {existingTransaction.note}
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount
            </label>
            <div className="text-xs text-gray-500 mb-1">
              Positive (+) for income, Negative (-) for expenses
            </div>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., 100 or -50"
              required
              autoFocus
            />
            {amount && parseFloat(amount) !== 0 && (
              <div className={`text-sm mt-1 font-medium ${parseFloat(amount) > 0 ? 'text-green-600' : 'text-primary'}`}>
                {parseFloat(amount) > 0 ? 'Income' : 'Expense'}: ${Math.abs(parseFloat(amount)).toFixed(2)}
              </div>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Note (optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., Salary, Groceries, Coffee"
              rows={3}
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors"
            >
              {existingTransaction ? 'Update' : 'Add'}
            </button>
            {existingTransaction && onDelete && (
              <button
                type="button"
                onClick={() => {
                  if (confirm('Delete this transaction?')) {
                    onDelete(existingTransaction.id);
                    onClose();
                  }
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
