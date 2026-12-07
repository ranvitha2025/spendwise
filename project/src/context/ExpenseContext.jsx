import { createContext, useContext, useEffect, useState } from "react"; 
const ExpenseContext = createContext(null);
const initialExpenses = [
  { id: 1, title: "Masala dosa at canteen", amount: 60, category: "Food", date: "2026-12-01" },
  { id: 2, title: "Metro card recharge", amount: 300, category: "Travel", date: "2026-12-02" },
  { id: 3, title: "Engineering Maths reference book", amount: 450, category: "Books", date: "2026-12-02" },
  { id: 4, title: "Chai and samosa with friends", amount: 40, category: "Food", date: "2026-12-03" },
  { id: 5, title: "Auto to railway station", amount: 120, category: "Travel", date: "2026-12-04" },
  { id: 6, title: "Photocopy and printouts", amount: 85, category: "Other", date: "2026-12-05" },
  { id: 7, title: "Biryani from hostel mess outing", amount: 220, category: "Food", date: "2026-12-06" },
  { id: 8, title: "Mobile data pack", amount: 299, category: "Other", date: "2026-12-07" },
];
    const loadExpenses = () => { 
        try { const saved = localStorage.getItem("spendwise_expenses"); 
            return saved ? JSON.parse(saved) : initialExpenses; }
             catch { return initialExpenses; }
             };
              export function ExpenseProvider({ children }) {
                 const [expenses, setExpenses] = useState(loadExpenses); 
                 const [budget, setBudget] = useState(5000); 
                 useEffect(() => { 
                    localStorage.setItem("spendwise_expenses", JSON.stringify(expenses)); 
                }, [expenses]); 
                const addExpense = (expense) => { 
                    const newItem = { ...expense, id: Date.now() }; 
                    setExpenses([newItem, ...expenses]);
                 };
                  const deleteExpense = (id) => { setExpenses(expenses.filter((e) => e.id !== id)); 

                  };
                   const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
                    const remaining = budget - totalSpent; 
                    return ( 
                    <ExpenseContext.Provider
                     value={{
                         expenses,
                         budget,
                          setBudget,
                           totalSpent,
                            remaining, addExpense, deleteExpense, }} > 
                            {children}
                             </ExpenseContext.Provider>
                         );
                         } 
                         export function useExpenses() { 
                            const ctx = useContext(ExpenseContext);
                             if (!ctx) { 
                                throw new Error("useExpenses must be used inside <ExpenseProvider>"); }
                                 return ctx; }