# Personal Money Tracker

Personal Money Tracker is a simple web application built using HTML, CSS, and JavaScript. It helps users manage their income and expenses, calculate their available balance, and keep track of their transactions in one place.

The project focuses on basic financial management with a clean and easy-to-use interface.

## Features

- **Income Tracking:** Add income and view total income.
- **Expense Tracking:** Record expenses and track total spending.
- **Balance Calculation:** Automatically calculate the available balance.
- **Transaction Management:** Add transactions with descriptions, categories, types, and amounts.
- **Edit and Delete:** Update or remove existing transactions.
- **Transaction History:** View all recorded transactions in a table.
- **Search and Filter:** Search transactions and filter them by type or category.
- **Data Persistence:** Store transactions using browser Local Storage.
- **Input Validation:** Prevent invalid amounts and expenses greater than the available balance.
- **Dark and Light Mode:** Switch between dark and light themes.
- **Category-wise Expense Summary:** View spending across different expense categories with percentage bars.
- **Responsive Design:** Use the application on different screen sizes.

## Screenshots

### Light Mode

![Personal Money Tracker - Light Mode](screenshots/light-mode.png)

### Dark Mode

![Personal Money Tracker - Dark Mode](screenshots/dark-mode.png)

### Expense Summary and Transaction History

![Expense Summary and Transaction History](screenshots/summary-and-history.png)

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser Local Storage

## Project Structure

```text
Personal-Money-Tracker/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/
    ├── light-mode.png
    ├── dark-mode.png
    └── summary-and-history.png
```

## How to Run the Project

1. Clone this repository:

   ```bash
   git clone https://github.com/Rupikaupa2006/Personal-Money-Tracker
   ```

2. Open the downloaded project folder.
3. Open `index.html` in your web browser.
4. Start adding your income and expenses.

No additional installation is required.

## How It Works

Users can add income and expenses through the overview section or the transaction form.

The application automatically updates the total income, total expenses, available balance, and category-wise expense summary whenever a transaction is added, edited, or deleted.

Transactions and the selected theme are saved in the browser using Local Storage, so they remain available after refreshing the page.

## Future Improvements

- Monthly expense summaries.
- Export transaction history.
- More detailed financial reports.

## Author

Developed as a personal project to practice HTML, CSS, and JavaScript fundamentals.