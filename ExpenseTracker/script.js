let expenses = [];

const titleInput = document.getElementById("title-input");
const amountInput = document.getElementById("amount-input");
const categoryInput = document.getElementById("category-input");
const addBtn = document.getElementById("add-btn");
const errorMsg = document.getElementById("error-msg");
const filterSelect = document.getElementById("filter-select");
const totalAmountEl = document.getElementById("total-amount");
const expenseList = document.getElementById("expense-list");

function calculateTotal(expenseArray) {
  return expenseArray.reduce((total, item) => total + item.amount, 0);
}

function renderExpenses() {
  const selectedCategory = filterSelect.value;

  const filteredExpenses =
    selectedCategory === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === selectedCategory);

  if (expenses.length === 0) {
    expenseList.innerHTML = `<p class="empty-msg">Add your Expenses.</p>`;
  } else if (filteredExpenses.length === 0) {
    expenseList.innerHTML = `<p class="empty-msg">No expenses found in this category.</p>`;
  } else {
    expenseList.innerHTML = filteredExpenses
      .map((expense) => {
        const { title, amount, category } = expense;
        return `
          <li>
            <div class="expense-info">
              <span class="expense-title">${title}</span>
              <span class="expense-category">${category}</span>
            </div>
            <span class="expense-amount">₱${amount.toFixed(2)}</span>
          </li>
        `;
      })
      .join("");
  }

  const total = calculateTotal(filteredExpenses);
  totalAmountEl.textContent = total.toFixed(2);
}

const handleAddExpense = () => {
  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (title === "" || amount <= 0 || Number.isNaN(amount)) {
    errorMsg.textContent = "Please enter a valid title and an amount greater than 0.";
    return;
  }

  errorMsg.textContent = "";

  const newExpense = {
    id: Date.now(),
    title,
    amount,
    category
  };

  expenses = [...expenses, newExpense];

  titleInput.value = "";
  amountInput.value = "";
  renderExpenses();
};

addBtn.addEventListener("click", handleAddExpense);
filterSelect.addEventListener("change", () => renderExpenses());

renderExpenses();