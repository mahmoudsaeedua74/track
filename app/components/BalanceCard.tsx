'use client';

import { useState, useEffect } from 'react';

interface BalanceCardProps {
  calculatedBalance: number;
  totalTransactions: number;
  onBalanceUpdate: (newStartingBalance: number) => void;
}

export default function BalanceCard({
  calculatedBalance,
  totalTransactions,
  onBalanceUpdate,
}: BalanceCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(calculatedBalance.toString());

  useEffect(() => {
    if (!isEditing) {
      setInputValue(calculatedBalance.toString());
    }
  }, [calculatedBalance, isEditing]);

  const handleSave = () => {
    const desiredTotal = parseFloat(inputValue) || 0;
    // Calculate what the starting balance should be to achieve this total
    // desiredTotal = startingBalance + totalTransactions
    // startingBalance = desiredTotal - totalTransactions
    const newStartingBalance = desiredTotal - totalTransactions;
    onBalanceUpdate(newStartingBalance);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setInputValue(calculatedBalance.toString());
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3 text-gray-800">Current Balance</h2>
      {isEditing ? (
        <div className="space-y-3">
          <div className="text-xs text-gray-500 mb-1">
            Set your total balance (starting balance + all transactions)
          </div>
          <input
            type="number"
            step="0.01"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter total balance"
            autoFocus
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-3xl font-bold text-gray-900">
              ${calculatedBalance.toFixed(2)}
            </span>
            <button
              onClick={() => setIsEditing(true)}
              className="text-primary hover:underline text-sm"
            >
              Adjust
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
