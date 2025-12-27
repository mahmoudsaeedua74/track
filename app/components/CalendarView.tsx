'use client';

import { useState } from 'react';
import { Transaction } from '../types';
import { getCalendarDays, formatDate, parseDateKey } from '../utils/dateUtils';
import { getDailyTotal, getDailyTransactions } from '../utils/calculations';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';

interface CalendarViewProps {
  transactions: Transaction[];
  onSaveTransaction: (transaction: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
}

export default function CalendarView({
  transactions,
  onSaveTransaction,
  onDeleteTransaction,
}: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>(undefined);
  const [showTransactions, setShowTransactions] = useState<Date | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = getCalendarDays(year, month);

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleDayClick = (date: Date) => {
    const dailyTransactions = getDailyTransactions(transactions, date);
    if (dailyTransactions.length > 0) {
      // Show existing transactions
      setShowTransactions(date);
      setSelectedDate(null);
      setEditingTransaction(undefined);
    } else {
      // Open form to add new transaction
      setSelectedDate(date);
      setEditingTransaction(undefined);
      setShowTransactions(null);
    }
  };

  const handleEditTransaction = (transaction: Transaction) => {
    const transactionDate = parseDateKey(transaction.date);
    setSelectedDate(transactionDate);
    setEditingTransaction(transaction);
    setShowTransactions(null);
  };

  const handleCloseForm = () => {
    setSelectedDate(null);
    setEditingTransaction(undefined);
  };

  const handleCloseTransactions = () => {
    setShowTransactions(null);
  };

  const handleAddNewForDate = (date: Date) => {
    setSelectedDate(date);
    setEditingTransaction(undefined);
    setShowTransactions(null);
  };

  const dailyTransactions = showTransactions ? getDailyTransactions(transactions, showTransactions) : [];

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Previous month"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-lg font-semibold text-gray-800">{monthName}</h2>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Next month"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-xs font-medium text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for days before month start */}
          {Array.from({ length: (days[0]?.getDay() || 0) }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {days.map((date) => {
            const dateKey = formatDate(date);
            const dayTotal = getDailyTotal(transactions, date);
            const isToday = formatDate(new Date()) === dateKey;

            return (
              <button
                key={dateKey}
                onClick={() => handleDayClick(date)}
                className={`
                  aspect-square p-1 border rounded-md hover:bg-gray-50 transition-colors text-left
                  ${isToday ? 'border-primary border-2' : 'border-gray-200'}
                  ${dayTotal > 0 ? 'bg-green-50' : dayTotal < 0 ? 'bg-red-50' : ''}
                `}
              >
                <div className="text-xs text-gray-600 mb-1">{date.getDate()}</div>
                {dayTotal !== 0 && (
                  <div className={`text-xs font-semibold ${dayTotal > 0 ? 'text-green-600' : 'text-primary'}`}>
                    {dayTotal > 0 ? '+' : ''}${dayTotal.toFixed(2)}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedDate && (
        <TransactionForm
          selectedDate={selectedDate}
          existingTransaction={editingTransaction}
          onSave={onSaveTransaction}
          onDelete={onDeleteTransaction}
          onClose={handleCloseForm}
        />
      )}

      {showTransactions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {showTransactions.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </h2>
              <button
                onClick={handleCloseTransactions}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <TransactionList
              transactions={dailyTransactions}
              onEdit={handleEditTransaction}
              onDelete={onDeleteTransaction}
            />

            <button
              onClick={() => handleAddNewForDate(showTransactions)}
              className="mt-4 w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors"
            >
              + Add Transaction
            </button>
          </div>
        </div>
      )}
    </>
  );
}