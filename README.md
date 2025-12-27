# Money Tracker

A simple, clean, and mobile-first personal finance tracking application built with Next.js.

## Features

- **Manual Balance Entry**: Set your starting balance at any time
- **Simple Transaction System**: 
  - Enter **positive amounts** for income (money coming in)
  - Enter **negative amounts** for expenses (money going out)
  - One unified system for all transactions
- **Daily Transaction Tracking**: Record multiple transactions per day with notes
- **Edit & Delete Transactions**: View and modify past transactions easily
- **Calendar View**: Visual calendar interface showing daily totals
- **Weekly Reports**: Track net transactions from Friday to Thursday
- **Monthly Reports**: View income, expenses, and net totals for the full calendar month
- **Automatic Balance Calculation**: Real-time balance updates based on all transactions
- **Transaction Notes**: Add descriptions/notes to every transaction

## Design

- **Primary Color**: #f25e22 (Orange-Red)
- **Background Color**: #f2f2f2 (Light Gray)
- **Mobile-First**: Optimized for mobile devices with responsive design
- **Clean & Minimal**: Simple, elegant UI focused on ease of use

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Usage

1. **Set Your Starting Balance**: Click "Edit" on the Current Balance card to set your initial balance
2. **Add Transactions**: 
   - Click on any day in the calendar to add a transaction
   - Enter a **positive amount** for income (e.g., `1000` for salary)
   - Enter a **negative amount** for expenses (e.g., `-50` for groceries)
   - Add optional notes/descriptions
3. **View & Edit Transactions**: 
   - Click on a day with transactions to see all entries
   - Click "Edit" to modify any transaction
   - Click "Delete" to remove a transaction
4. **View Reports**: Check the Weekly and Monthly Report sections to see your summaries
5. **Track Daily**: Your calculated balance updates automatically based on all transactions

## Data Storage

All data is stored locally in your browser's localStorage. Your data persists across sessions but is specific to the browser and device you're using.

## Technology Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Hooks**: State management

## License

This project is open source and available for personal use.
