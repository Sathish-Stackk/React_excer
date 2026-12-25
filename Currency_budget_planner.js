
import React, { useState } from "react";

function BudgetPlanner() {
  const [budget, setBudget] = useState(10000);
  const [expense, setExpense] = useState("");
  const [items, setItems] = useState([]);

  const total = items.reduce(
    (sum, item) => sum + item.amount, 0
  );

  const remaining = budget - total;

  const addExpense = () => {
    const amount = Number(expense);

    if (!Number.isFinite(amount) || amount <= 0) return;

    setItems(prev => [
      ...prev,
      { id: Date.now(), amount }
    ]);
    setExpense("");
  };

  return (
    <div>
      <h2>Budget Planner</h2>

      <label>Monthly Budget:</label>
      <input
        type="number"
        value={budget}
        onChange={e => setBudget(Number(e.target.value))}
      />

      <input
        type="number"
        placeholder="Enter expense"
        value={expense}
        onChange={e => setExpense(e.target.value)}
      />

      <button onClick={addExpense}>Add Expense</button>

      <h3>Total Spent: ₹{total}</h3>
      <h3>Remaining: ₹{remaining}</h3>

      {items.map(item => (
        <p key={item.id}>Expense: ₹{item.amount}</p>
      ))}
    </div>
  );
}

export default BudgetPlanner;
