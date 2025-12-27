'use client';

import { Transaction } from '../types';
import {
  getWeeklyTotal,
  getMonthlyTotal,
  getMonthlyIncome,
  getMonthlyExpenses,
} from '../utils/calculations';
import { getWeekStartDate, getWeekEndDate } from '../utils/dateUtils';

interface ReportsSummaryProps {
  transactions: Transaction[];
  currentDate: Date;
}

export default function ReportsSummary({
  transactions,
  currentDate,
}: ReportsSummaryProps) {
  const weeklyTotal = getWeeklyTotal(transactions, currentDate);
  const monthlyTotal = getMonthlyTotal(transactions, currentDate);
  const monthlyIncome = getMonthlyIncome(transactions, currentDate);
  const monthlyExpenses = getMonthlyExpenses(transactions, currentDate);

  const weekStart = getWeekStartDate(currentDate);
  const weekEnd = getWeekEndDate(currentDate);

  const weekStartStr = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const weekEndStr = weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const monthStr = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">Weekly Report</h2>
        <div className="text-sm text-gray-600 mb-2">
          {weekStartStr} - {weekEndStr}
        </div>
        <div className={`text-2xl font-bold ${weeklyTotal >= 0 ? 'text-green-600' : 'text-primary'}`}>
          {weeklyTotal >= 0 ? '+' : ''}${weeklyTotal.toFixed(2)}
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {weeklyTotal >= 0 ? 'Net Income' : 'Net Expense'}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-4">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">Monthly Report</h2>
        <div className="text-sm text-gray-600 mb-3">{monthStr}</div>
        <div className="space-y-2">
          <div>
            <div className="text-xl font-bold text-green-600">
              +${monthlyIncome.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500">Total Income</div>
          </div>
          <div className="border-t pt-2">
            <div className="text-xl font-bold text-primary">
              -${monthlyExpenses.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500">Total Expenses</div>
          </div>
          <div className="border-t pt-2">
            <div className={`text-xl font-bold ${monthlyTotal >= 0 ? 'text-green-600' : 'text-primary'}`}>
              {monthlyTotal >= 0 ? '+' : ''}${monthlyTotal.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500">Net (Income - Expenses)</div>
          </div>
        </div>
      </div>
    </div>
  );
}