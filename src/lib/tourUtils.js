import { driver } from "driver.js";

export const startTour = () => {
  const driverObj = driver({
    showProgress: true,
    animate: true,
    allowClose: true,
    overlayColor: 'oklch(0% 0 0 / 0.5)',
    nextBtnText: 'Next',
    prevBtnText: 'Previous',
    doneBtnText: 'Done',
    steps: [
      {
        element: '#sidebar-logo',
        popover: {
          title: 'Welcome to FinDash!',
          description: 'A premium, modern finance dashboard to manage all your personal transactions in one place.',
          position: 'right',
          align: 'start'
        }
      },
      {
        element: '#summary-cards',
        popover: {
          title: 'Financial Summary',
          description: 'Get a quick glance at your total balance, monthly income, and expenses calculated in real-time.',
          position: 'bottom',
          align: 'center'
        }
      },
      {
        element: '#balance-chart',
        popover: {
          title: 'Balance Trend',
          description: 'Visualize your wealth accumulation over time. You can toggle full-screen mode here for a deeper look.',
          position: 'right',
          align: 'start'
        }
      },
      {
        element: '#spending-breakdown',
        popover: {
          title: 'Spending Insights',
          description: 'See exactly where your money goes with our categorical breakdown chart.',
          position: 'left',
          align: 'start'
        }
      },
      {
        element: '#table-filters',
        popover: {
          title: 'Powerful Filters',
          description: 'Search for specific transactions or filter by type and category to find exactly what you need.',
          position: 'bottom',
          align: 'center'
        }
      },
      {
        element: '#add-transaction-btn',
        popover: {
          title: 'Manage Transactions',
          description: 'In Admin mode, you can add, edit, or delete transactions instantly. All changes are saved locally.',
          position: 'left',
          align: 'center'
        }
      },
      {
        element: '#role-selector',
        popover: {
          title: 'Role-Based Access',
          description: 'Switch between Admin and Viewer roles to see how the dashboard behaves for different user types.',
          position: 'bottom',
          align: 'end'
        }
      }
    ]
  });

  driverObj.drive();
};
