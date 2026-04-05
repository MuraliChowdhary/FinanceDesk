import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/layout/Navbar";
import TabNav from "./components/layout/TabNav";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";

function AppContent() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  function renderPage() {
    if (activeTab === "Transactions") return <Transactions />;
    if (activeTab === "Insights") return <Insights />;
    return <Dashboard />;
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Navbar />
      <TabNav active={activeTab} onChange={setActiveTab} />
      <main className="max-w-6xl mx-auto px-6 py-8">
        {renderPage()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}