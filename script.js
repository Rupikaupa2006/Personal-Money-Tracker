
let totalIncome = 0;
let totalExpenses = 0;
let transactions = [];
let editIndex = -1;

const incomeInput = document.getElementById("income-input");
const expenseInput = document.getElementById("expense-input");
const incomeDisplay = document.getElementById("total-income");
const expensesDisplay = document.getElementById("total-expenses");
const balanceDisplay = document.getElementById("balance");
const errorMessage = document.getElementById("error-message");
const successMessage = document.getElementById("success-message");

const transactionForm = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const transactionType = document.getElementById("transaction-type");
const categoryInput = document.getElementById("category");
const transactionAmount = document.getElementById("transaction-amount");
const transactionList = document.getElementById("transaction-list");
const transactionError = document.getElementById("transaction-error");
const transactionSuccess = document.getElementById("transaction-success");
const addTransactionButton = document.getElementById("add-transaction");
const cancelEditButton = document.getElementById("cancel-edit");

const transactionSearch = document.getElementById("transaction-search");
const filterType = document.getElementById("filter-type");
const filterCategory = document.getElementById("filter-category");
const clearFiltersButton = document.getElementById("clear-filters");
const themeToggle = document.getElementById("theme-toggle");
const categorySummary = document.getElementById("category-summary");

function loadTransactions() {
    try {
        const savedTransactions = localStorage.getItem("transactions");

        if (savedTransactions) {
            transactions = JSON.parse(savedTransactions);

            if (!Array.isArray(transactions)) {
                transactions = [];
            }
        }
    } catch (error) {
        transactions = [];
    }
}

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

document.getElementById("add-income").addEventListener("click", function () {
    successMessage.textContent = "";
    const amount = Number(incomeInput.value);

    if (amount <= 0 || incomeInput.value === "") {
        errorMessage.textContent = "Please enter a valid income amount.";
        return;
    }

    transactions.push({
        date: new Date().toLocaleDateString(),
        description: "Income",
        category: "Other",
        type: "income",
        amount: amount
    });

    saveTransactions();
    updateBalance();
    applyFilters();

    incomeInput.value = "";
    errorMessage.textContent = "";
    successMessage.textContent = "Income added successfully.";
});

document.getElementById("add-expense").addEventListener("click", function () {
    successMessage.textContent = "";
    const amount = Number(expenseInput.value);

    if (amount <= 0 || expenseInput.value === "") {
        errorMessage.textContent = "Please enter a valid expense amount.";
        return;
    }

    if (amount > totalIncome - totalExpenses) {
        errorMessage.textContent = "Expense cannot be greater than your available balance.";
        return;
    }

    transactions.push({
        date: new Date().toLocaleDateString(),
        description: "Expense",
        category: "Other",
        type: "expense",
        amount: amount
    });

    saveTransactions();
    updateBalance();
    applyFilters();

    expenseInput.value = "";
    errorMessage.textContent = "";
    successMessage.textContent = "Expense added successfully.";
});

transactionForm.addEventListener("submit", function (event) {
    event.preventDefault();
    transactionSuccess.textContent = "";

    const description = descriptionInput.value.trim();
    const type = transactionType.value;
    const category = categoryInput.value;
    const amount = Number(transactionAmount.value);

    if (description === "" || transactionAmount.value === "" || amount <= 0) {
        transactionError.textContent = "Please enter a valid description and amount.";
        return;
    }

    let availableBalance = totalIncome - totalExpenses;

    if (type === "expense") {
        if (editIndex !== -1 && transactions[editIndex].type === "expense") {
            availableBalance += transactions[editIndex].amount;
        }

        if (amount > availableBalance) {
            transactionError.textContent = "Expense cannot be greater than your available balance.";
            return;
        }
    }

    const transaction = {
        date: editIndex === -1 ? new Date().toLocaleDateString() : transactions[editIndex].date,
        description: description,
        category: category,
        type: type,
        amount: amount
    };

    if (editIndex === -1) {
        transactions.push(transaction);
    } else {
        transactions.splice(editIndex, 1, transaction);
    }

    saveTransactions();
    updateBalance();
    resetForm();
    applyFilters();

    transactionSuccess.textContent = "Transaction saved successfully.";
});

function updateBalance() {
    totalIncome = 0;
    totalExpenses = 0;

    transactions.forEach(function (transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpenses += transaction.amount;
        }
    });

    let balance = totalIncome - totalExpenses;

    incomeDisplay.textContent = "₹" + totalIncome.toFixed(2);
    expensesDisplay.textContent = "₹" + totalExpenses.toFixed(2);
    balanceDisplay.textContent = "₹" + balance.toFixed(2);
    updateCategorySummary();
}


function updateCategorySummary() {
    categorySummary.innerHTML = "";

    let categoryTotals = {};

    transactions.forEach(function (transaction) {
        if (transaction.type === "expense") {
            if (categoryTotals[transaction.category]) {
                categoryTotals[transaction.category] += transaction.amount;
            } else {
                categoryTotals[transaction.category] = transaction.amount;
            }
        }
    });

    let total = Object.values(categoryTotals).reduce(function (sum, amount) {
        return sum + amount;
    }, 0);

    if (total === 0) {
        categorySummary.innerHTML = '<p class="empty-message">No expenses to display yet.</p>';
        return;
    }

    for (let category in categoryTotals) {
        let amount = categoryTotals[category];
        let percentage = (amount / total) * 100;

        categorySummary.innerHTML += `
            <div class="category-item">
                <div class="category-details">
                    <span class="category-name">${category}</span>
                    <span class="category-amount">₹${amount.toFixed(2)} (${percentage.toFixed(1)}%)</span>
                </div>
                <div class="category-bar">
                    <div class="category-progress" style="width: ${percentage}%"></div>
                </div>
            </div>
        `;
    }
}

function applyFilters() {
    let filteredTransactions = transactions.map(function (transaction, index) {
        return {
            transaction: transaction,
            originalIndex: index
        };
    });

    const searchValue = transactionSearch.value.toLowerCase();
    const selectedType = filterType.value;
    const selectedCategory = filterCategory.value;

    filteredTransactions = filteredTransactions.filter(function (item) {
        const transaction = item.transaction;

        const matchesSearch =
            transaction.description.toLowerCase().includes(searchValue) ||
            transaction.category.toLowerCase().includes(searchValue);

        const matchesType =
            selectedType === "all" || transaction.type === selectedType;

        const matchesCategory =
            selectedCategory === "all" || transaction.category === selectedCategory;

        return matchesSearch && matchesType && matchesCategory;
    });

    displayTransactions(filteredTransactions);
}

function displayTransactions(filteredTransactions) {
    transactionList.innerHTML = "";

    if (filteredTransactions.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.className = "empty-message";

        if (transactions.length === 0) {
            cell.textContent = "No transactions yet. Add your first transaction to get started.";
        } else {
            cell.textContent = "No matching transactions found.";
        }

        row.appendChild(cell);
        transactionList.appendChild(row);
        return;
    }

    filteredTransactions.forEach(function (item) {
        const transaction = item.transaction;
        const index = item.originalIndex;

        const row = document.createElement("tr");

        const dateCell = document.createElement("td");
        dateCell.textContent = transaction.date;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = transaction.description;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = transaction.category;

        const typeCell = document.createElement("td");
        typeCell.textContent = transaction.type;
        typeCell.className = transaction.type === "income" ? "income-type" : "expense-type";

        const amountCell = document.createElement("td");
        amountCell.textContent = "₹" + transaction.amount.toFixed(2);

        const actionCell = document.createElement("td");
        const actionButtons = document.createElement("div");
        actionButtons.className = "action-buttons";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-button";
        editButton.addEventListener("click", function () {
            editTransaction(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click", function () {
            deleteTransaction(index);
        });

        actionButtons.appendChild(editButton);
        actionButtons.appendChild(deleteButton);
        actionCell.appendChild(actionButtons);

        row.appendChild(dateCell);
        row.appendChild(descriptionCell);
        row.appendChild(categoryCell);
        row.appendChild(typeCell);
        row.appendChild(amountCell);
        row.appendChild(actionCell);

        transactionList.appendChild(row);
    });
}

function editTransaction(index) {
    const transaction = transactions[index];

    descriptionInput.value = transaction.description;
    transactionType.value = transaction.type;
    categoryInput.value = transaction.category;
    transactionAmount.value = transaction.amount;

    editIndex = index;
    addTransactionButton.textContent = "Update Transaction";
    cancelEditButton.hidden = false;
    transactionError.textContent = "";
    transactionSuccess.textContent = "";

    transactionForm.scrollIntoView({ behavior: "smooth" });
}

function deleteTransaction(index) {
    transactions.splice(index, 1);

    saveTransactions();
    updateBalance();
    applyFilters();

    if (editIndex === index) {
        resetForm();
    } else if (editIndex > index) {
        editIndex--;
    }
}

function resetForm() {
    transactionForm.reset();
    editIndex = -1;
    addTransactionButton.textContent = "Add Transaction";
    cancelEditButton.hidden = true;
    transactionError.textContent = "";
    transactionSuccess.textContent = "";
}

transactionSearch.addEventListener("input", applyFilters);
filterType.addEventListener("change", applyFilters);
filterCategory.addEventListener("change", applyFilters);

clearFiltersButton.addEventListener("click", function () {
    transactionSearch.value = "";
    filterType.value = "all";
    filterCategory.value = "all";
    applyFilters();
});

cancelEditButton.addEventListener("click", resetForm);
function applyTheme() {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "Light Mode";
    } else {
        document.body.classList.remove("dark-mode");
        themeToggle.textContent = "Dark Mode";
    }
}

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "Dark Mode";
    }
});

applyTheme();

loadTransactions();
updateBalance();
applyFilters();