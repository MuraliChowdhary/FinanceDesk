import { createContext,useContext,useState } from "react";
import { transactions as initialData } from "../data/mockData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [transactions, setTransactions] = useState(initialData);
  const [role, setRole] = useState("viewer"); // "viewer" | "admin"

    function addTransaction(newTx) {
    const tx = {
    ...newTx,
      id: Date.now(), 
    };
    setTransactions((prev) => [tx, ...prev]);
    }

    function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    }

    return (
    <AppContext.Provider
        value={{ transactions, role, setRole, addTransaction, deleteTransaction }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}