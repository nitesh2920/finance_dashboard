export const initialTransactions = [
  {
    id: "tx-1",
    date: "2026-04-01",
    amount: 125000,
    category: "Salary",
    type: "income",
    description: "Monthly Tech Salary"
  },
  {
    id: "tx-2",
    date: "2026-04-02",
    amount: 8500,
    category: "Groceries",
    type: "expense",
    description: "Supermarket"
  },
  {
    id: "tx-3",
    date: "2026-04-05",
    amount: 1499,
    category: "Subscriptions",
    type: "expense",
    description: "Netflix & Spotify"
  },
  {
    id: "tx-4",
    date: "2026-04-08",
    amount: 35000,
    category: "Housing",
    type: "expense",
    description: "Rent Payment"
  },
  {
    id: "tx-5",
    date: "2026-04-10",
    amount: 45000,
    category: "Freelance",
    type: "income",
    description: "Client Project"
  },
  {
    id: "tx-6",
    date: "2026-04-12",
    amount: 1200,
    category: "Travel",
    type: "expense",
    description: "Ola/Uber Rides"
  },
  {
    id: "tx-7",
    date: "2026-04-15",
    amount: 3500,
    category: "Dining",
    type: "expense",
    description: "Dinner with friends"
  }
];

export const userRoles = {
  ADMIN: 'ADMIN',
  VIEWER: 'VIEWER'
};

export const CATEGORY_COLORS = {
  Salary: '#10b981',
  Freelance: '#059669',
  Housing: '#3b82f6',
  Groceries: '#f59e0b',
  Subscriptions: '#8b5cf6',
  Travel: '#ef4444',
  Dining: '#ec4899',
  Default: '#6b7280'
};
