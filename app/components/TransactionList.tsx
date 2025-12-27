'use client';

import { Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="text-sm text-gray-500 text-center py-4">
        No transactions for this day
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="p-3 bg-gray-50 rounded-md border border-gray-200"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className={`text-lg font-semibold ${transaction.amount >= 0 ? 'text-green-600' : 'text-primary'}`}>
                {transaction.amount >= 0 ? '+' : ''}${transaction.amount.toFixed(2)}
              </div>
              {transaction.note && (
                <div className="text-sm text-gray-600 mt-1">
                  {transaction.note}
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(transaction)}
                className="text-primary hover:underline text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  if (confirm('Delete this transaction?')) {
                    onDelete(transaction.id);
                  }
                }}
                className="text-red-600 hover:underline text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
