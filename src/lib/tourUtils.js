import { driver } from "driver.js";

export const startTour = () => {
  const isMobile = window.innerWidth < 768;

  const driverObj = driver({
    showProgress: true,
    animate: true,
    allowClose: true,
    overlayColor: 'oklch(0% 0 0 / 0.7)',
    nextBtnText: 'Next →',
    prevBtnText: '← Back',
    doneBtnText: 'Finish',
    showButtons: ['next', 'previous', 'close'],
    popoverClass: 'fin-tour-popover',
    steps: [
      {
        element: '#sidebar-logo',
        popover: {
          title: 'Welcome to Finance Dashboard!',
          description: 'A finance dashboard. This tour will guide you through the key features. You can skip anytime using the button below.',
          position: isMobile ? 'bottom' : 'right',
          align: 'start'
        }
      },
      {
        element: '#summary-cards',
        popover: {
          title: 'Financial Summary',
          description: 'Real-time calculation of your total balance, income, and expenses.',
          position: 'bottom',
          align: 'center'
        }
      },
      {
        element: '#balance-chart',
        popover: {
          title: 'Balance Trend',
          description: 'Visualize your wealth growth. Expand to full screen for detailed analysis.',
          position: isMobile ? 'bottom' : 'right',
          align: 'start'
        }
      },
      {
        element: '#spending-breakdown',
        popover: {
          title: 'Spending Insights',
          description: 'Categorical breakdown of your monthly expenses.',
          position: isMobile ? 'bottom' : 'left',
          align: 'start'
        }
      },
      {
        element: '#table-filters',
        popover: {
          title: 'Powerful Filters',
          description: 'Search and filter your transactions instantly without horizontal scrolling.',
          position: 'bottom',
          align: 'center'
        }
      },
      {
        element: '#add-transaction-btn',
        popover: {
          title: 'Manage Data',
          description: 'Add new entries or edit existing ones in Admin mode.',
          position: 'top',
          align: 'center'
        }
      },
      {
        element: '#role-selector',
        popover: {
          title: 'Switch Roles',
          description: 'Toggle between Viewer and Admin modes to see dynamic UI changes.',
          position: 'bottom',
          align: isMobile ? 'center' : 'end'
        }
      }
    ]
  });

  driverObj.drive();
};

