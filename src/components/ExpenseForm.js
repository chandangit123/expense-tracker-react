import React, { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Food");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title || !amount || !date) return;
    addExpense({
      title,
      amount: parseFloat(amount),
      date,
      category,
    });
    setTitle("");
    setAmount("");
    setDate("");
    setCategory("Food");
  };

  return (
    <form className="expense-form" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Other</option>
      </select>
      <button type="submit">➕ Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
