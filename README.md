# Finance Dashboard

Tracking money shouldn't feel like a chore. This project is a clean and interactive finance dashboard built to demonstrate UI design, state management, and frontend architecture. It helps users understand their financial activity in a simple and intuitive way.

---

## Features

- **Guided Tour**  
  Built using `driver.js`, this interactive walkthrough helps users quickly understand the dashboard, charts, and filters.

- **Dashboard Summary Cards**  
  Displays total balance, income, and expenses with real-time updates.

- **Dynamic Charts**
  - **Balance Trend Graph**: Tracks financial changes over time  
  - **Spending Pie Chart**: Visualizes category-wise spending  

- **Advanced Filtering**
  - Search by description  
  - Filter by type and category  
  - Date presets (Last 7 days, This Month, etc.)  

- **Pagination**  
  Keeps large transaction lists manageable (8 items per page)

- **Role-Based UI**
  - **Admin**: Can add, edit, and manage transactions  
  - **Viewer**: Read-only access  

- **Dark & Light Mode**  
  Seamless theme switching with consistent design

- **Export Functionality**  
  Export data as CSV or JSON

- **Responsive Design**  
  Fully optimized for mobile, tablet, and desktop screens

---

## How this meets the requirements

The implementation aligns directly with the assignment goals:

- **Dashboard Overview**  
  Summary cards and charts provide a clear financial snapshot  

- **Transactions Section**  
  A structured table with search, filtering, and pagination  

- **Role-Based UI**  
  Simulated Admin and Viewer roles with conditional UI rendering  

- **Insights Section**  
  Displays key insights such as top spending category and monthly comparisons  

- **State Management**  
  React Context is used to maintain a centralized state for transactions, filters, and UI behavior  

---

## Insights Engine

The dashboard includes simple analytical logic to help users understand their data:

- **Top Spending Category**  
  Automatically identifies where most money is being spent  

- **Monthly Comparison**  
  Highlights changes in spending compared to the previous month  

---

## Component Design (Scalability)

The application is built using reusable and modular components:

- `SummaryCard` → Displays key financial metrics  
- `TransactionList` → Handles filtering, sorting, and pagination  
- `BalanceChart` → Encapsulates chart logic using Recharts  
- `ui/` → Shared components like buttons, cards, and inputs  

This approach ensures maintainability and scalability.

---

## Project Structure

```
src/
├── components/
│   ├── dashboard/       # Charts and summary cards
│   ├── transactions/    # Table, filters, and modals
│   ├── layout/          # Sidebar, navbar, layout
│   └── ui/              # Reusable UI components
├── context/             # Global state management
├── data/                # Mock data and constants
├── lib/                 # Utilities (export, tour config)
└── index.css            # Global styles
```

---

## Tech Stack

- React (Vite)  
- Tailwind CSS  
- DaisyUI  
- Recharts  
- Driver.js  

---

## Getting Started

This is a standard Vite project using **pnpm**.

1. Install dependencies:
```bash
pnpm install
```

2. Start development server:
```bash
pnpm dev
```

3. Build for production:
```bash
pnpm build
```

---

