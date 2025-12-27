'use client';

import { useState, useEffect } from 'react';
import { FinanceData, Transaction } from './types';
import { loadFinanceData, saveFinanceData } from './utils/storage';
import { calculateBalance } from './utils/calculations';
import BalanceCard from './components/BalanceCard';
import CalendarView from './components/CalendarView';
import ReportsSummary from './components/ReportsSummary';

export default function Home() {
  const [data, setData] = useState<FinanceData>({
    currentBalance: 0,
    transactions: [],
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadedData = loadFinanceData();
    setData(loadedData);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveFinanceData(data);
    }
  }, [data, isLoaded]);

  const handleBalanceUpdate = (balance: number) => {
    setData((prev) => ({ ...prev, currentBalance: balance }));
  };

  const handleSaveTransaction = (transaction: Transaction) => {
    setData((prev) => {
      const existingIndex = prev.transactions.findIndex((t) => t.id === transaction.id);
      if (existingIndex >= 0) {
        // Update existing transaction
        const updated = [...prev.transactions];
        updated[existingIndex] = transaction;
        return { ...prev, transactions: updated };
      } else {
        // Add new transaction
        return {
          ...prev,
          transactions: [...prev.transactions, transaction],
        };
      }
    });
  };

  const handleDeleteTransaction = (id: string) => {
    setData((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== id),
    }));
  };

  const calculatedBalance = calculateBalance(data.currentBalance, data.transactions);
  const totalTransactions = data.transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <main className="min-h-screen bg-background p-4 pb-8 max-w-4xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Money Tracker</h1>
        <p className="text-gray-600 text-sm">Track your daily transactions</p>
        <p className="text-xs text-gray-500 mt-1">
          Enter positive amounts for income, negative amounts for expenses
        </p>
      </header>

      <div className="space-y-6">
        <BalanceCard
          calculatedBalance={calculatedBalance}
          totalTransactions={totalTransactions}
          onBalanceUpdate={handleBalanceUpdate}
        />

        <CalendarView
          transactions={data.transactions}
          onSaveTransaction={handleSaveTransaction}
          onDeleteTransaction={handleDeleteTransaction}
        />

        <ReportsSummary
          transactions={data.transactions}
          currentDate={new Date()}
        />
      </div>
    </main>
  );
}