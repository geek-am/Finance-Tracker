# FinTrack

FinTrack is a personal finance tracking application built with React and Vite. It helps users record income and expenses, monitor a monthly budget, review recent activity, and analyze spending patterns through interactive charts.

The application is fully client-side. Transaction and budget data are stored in the browser using `localStorage`, and sample transactions are seeded automatically on first launch to make the interface immediately usable.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Application Routes](#application-routes)
- [Data Model](#data-model)
- [Persistence and External Data](#persistence-and-external-data)
- [Project Structure](#project-structure)
- [Current Limitations](#current-limitations)

## Overview

FinTrack provides a modern single-page interface for day-to-day personal finance management. The app focuses on four main areas:

- transaction recording
- monthly budget monitoring
- dashboard summaries
- analytics and spending insights

The default UI and currency formatting are optimized for Indian users, with INR as the base currency.

## Features

- Dashboard with current month income, expenses, net balance, and recurring expense totals
- Recent transactions panel with quick access to the full transaction list
- Transaction creation flow with validation for title, amount, category, type, and date
- Transaction editing and deletion directly from the transactions page
- Search, filter, date range, and sorting controls for transaction management
- Monthly budget tracking with spending progress, remaining budget, and daily budget guidance
- Category-wise spending analysis and all-time expense breakdowns
- Six-month income and expense trend visualizations using charts
- Recurring expense highlighting and recurring expense summaries
- Currency conversion support in analytics using live exchange rates
- Toast notifications for create, update, delete, and budget update actions
- Responsive layout with desktop sidebar navigation and mobile drawer behavior

## Tech Stack

### Core

- React 19
- Vite 8
- React Router DOM 7

### State and Forms

- React Context API
- React Hook Form
- Yup

### UI and Visualization

- Framer Motion
- React Icons
- Recharts
- React Toastify

### Utilities

- Axios
- date-fns
- uuid

## Project Architecture

The application uses a straightforward client-side architecture:

- `FinanceProvider` in `src/context/FinanceContext.jsx` owns transaction and budget state
- custom hooks such as `useTransactions`, `useBudget`, and `useCurrency` derive filtered data and analytics
- page components under `src/pages` compose the main views
- reusable UI components under `src/components` handle forms, cards, filters, charts, and layout
- helper utilities under `src/utils` centralize categories, formatting, and seed data

There is no backend service in this repository. The only external data dependency is the exchange-rate request used for analytics currency conversion.

## Getting Started

### Prerequisites

- Node.js
- npm

A recent Node.js LTS version is recommended for the Vite toolchain used in this repository.

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

By default, Vite serves the app locally and prints the development URL in the terminal.

### Create a Production Build

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Available Scripts

- `npm run dev`: starts the Vite development server with hot module replacement
- `npm run build`: creates an optimized production build in `dist/`
- `npm run lint`: runs ESLint across the project
- `npm run preview`: serves the production build locally for verification

## Application Routes

- `/`: redirects to `/dashboard`
- `/dashboard`: summary view with monthly stats, charts, budget card, and recent transactions
- `/transactions`: searchable and filterable transaction list with edit and delete actions
- `/transactions/new`: form for adding a new transaction
- `/budget`: monthly budget management and category spending breakdown
- `/analytics`: multi-tab analytics view for overview, categories, trends, and recurring expenses

## Data Model

### Transaction Shape

Each transaction stored in state follows this structure:

```js
{
  id: "uuid",
  title: "Apartment Rent",
  amount: 18000,
  category: "rent",
  type: "expense", // or "income"
  date: "2026-03-01",
  notes: "Monthly rent payment",
  recurring: true
}
```

### Budget Shape

```js
{
  monthlyBudget: 50000
}
```

### Supported Categories

Expense categories:

- `food`
- `travel`
- `rent`
- `shopping`
- `entertainment`
- `health`
- `utilities`
- `subscriptions`
- `other`

Income categories:

- `salary`
- `freelance`
- `investment`
- `other`

## Persistence and External Data

### Local Storage

The app persists data using these browser storage keys:

- `finance_transactions`
- `finance_budget`

Behavior:

- if no transactions exist in storage, the app seeds sample transaction data on first load
- budget defaults to `{ monthlyBudget: 50000 }` when storage is empty
- every transaction or budget update is immediately persisted to `localStorage`

### Exchange Rate API

Currency conversion data is fetched from:

- `https://api.exchangerate-api.com/v4/latest/{baseCurrency}`

This is used by `src/hooks/useCurrency.js` and `src/services/api.js` to support analytics display in multiple currencies.

## Project Structure

```text
Finance Tracker/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BudgetCard.jsx
│   │   ├── Charts.jsx
│   │   ├── Filters.jsx
│   │   ├── Layout.jsx
│   │   ├── SearchBar.jsx
│   │   ├── TransactionCard.jsx
│   │   └── TransactionForm.jsx
│   ├── context/
│   │   └── FinanceContext.jsx
│   ├── hooks/
│   │   ├── useBudget.js
│   │   ├── useCurrency.js
│   │   ├── useDebounce.js
│   │   └── useTransactions.js
│   ├── pages/
│   │   ├── AddTransaction.jsx
│   │   ├── Analytics.jsx
│   │   ├── Budget.jsx
│   │   ├── Dashboard.jsx
│   │   └── Transactions.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   ├── categories.js
│   │   ├── currencyFormatter.js
│   │   └── sampleData.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Current Limitations

- No authentication or multi-user support
- No backend or database persistence beyond the current browser
- No test suite is configured in this repository
- Exchange rate conversion depends on third-party API availability
- Transaction data is local to the device and browser profile where the app is used
