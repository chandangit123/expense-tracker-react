import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function ExpenseChart({ expenses }) {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const data = months.map((_, monthIndex) =>
    expenses
      .filter((exp) => new Date(exp.date).getMonth() === monthIndex)
      .reduce((sum, exp) => sum + exp.amount, 0)
  );

  return (
    <div className="chart-container">
      <Bar
        data={{
          labels: months,
          datasets: [
            {
              label: "Monthly Expenses (₹)",
              data,
              backgroundColor: "#4f46e5",
              borderRadius: 5,
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: { legend: { display: false } },
        }}
      />
    </div>
  );
}

export default ExpenseChart;
