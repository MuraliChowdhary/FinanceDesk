# FinanceDesk — Finance Dashboard UI**

FinanceDesk is a frontend-only finance dashboard built with React and Vite. It tracks income, expenses, and spending patterns using static mock data over four months (January to April 2026).

### Getting Started
1. Run `npm install` to install the necessary packages.
2. Use `npm run dev` to start the development server.
3. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Features
- **Dashboard Overview:** Displays summary cards for balance, income, expenses, and savings rate. Includes a monthly income versus expense bar chart and a spending breakdown donut chart by category.
- **Transactions:** A complete list that includes a search function, category filter, type filter, and sorting options. Each row displays the date, amount, category, and type badge.
- **Insights:** Provides six computed insights: highest spending category, month-over-month expense change, biggest single expense, savings rate, income/expense ratio, and net savings.
- **Role-Based UI:** Allows users to switch between Viewer (read-only) and Admin (can add and delete transactions) via a dropdown in the navbar.
- **Empty States:** Graceful handling when filters return no results.
- **Responsive Design:** Works seamlessly across mobile, tablet, and desktop devices.

### Approach
- **State Management:** Utilizes React Context for shared state (transactions and role) and local `useState` for UI-specific concerns like filters and search. This approach remains simple as the data requirements do not justify the complexity of Redux or Zustand.
- **Component Structure:** The pages serve as thin composers, with feature logic residing in components. Pure computation (such as statistics and formatting) is handled in the utils/ directory, making each layer easy to understand and manage independently.
- **Charts:** Uses Recharts for visualizations, with custom tooltips to match the design. The data provided to the charts is processed by `statsHelpers.js`, keeping the chart components clean.
- **Mock Data:** Contains 37 transactions over four months, featuring realistic amounts in Indian rupees, along with corresponding categories and descriptions. This dataset is substantial enough to render the insights section meaningful without appearing artificial.

### Tech Stack
- React 18 + Vite
- Tailwind CSS
- Recharts
- Plain JavaScript (no TypeScript)