import React from "react";
import { FaTrash } from "react-icons/fa";

function ExpenseItem({ expense, deleteExpense }) {
  return (
    <div className="expense-item">
      <div>
        <strong>{expense.title}</strong> - ₹{expense.amount} ({expense.category})
        <br />
        <small>{new Date(expense.date).toLocaleDateString()}</small>
      </div>
      <button onClick={() => deleteExpense(expense.id)} className="delete-btn">
        <FaTrash />
      </button>
    </div>
  );
}

export default ExpenseItem;
