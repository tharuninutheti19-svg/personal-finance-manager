# Income & Expense Tracker
SheBuilds Milestone Project 1, by Karnam Harshitha (B.Tech AI&DS-B)

## Features
Summary cards, form validation, add/delete transactions, LocalStorage, empty state,
responsive layout, dark mode, category chart, CSV export.

**Tech:** HTML5, CSS3, Vanilla JavaScript (ES6+)

## Structure
    income-expense-tracker/
    ├── index.html
    ├── style.css
    ├── script.js
    └── README.md

## Run
Unzip, then double-click `index.html` (or use VS Code Live Server).

## GitHub
Create an empty public repository named `income-expense-tracker`, then in the project folder:

    git init
    git add .
    git commit -m "Add income and expense tracker"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/income-expense-tracker.git
    git push -u origin main

Commit again after each change you make, so your history shows your work.

## Deploy (GitHub Pages)
Repository Settings > Pages > Source: Deploy from a branch > `main`, `/ (root)` > Save.
Your link: `https://YOUR-USERNAME.github.io/income-expense-tracker/`
Alternative: drag the folder onto Netlify Drop.

**Live link:** (add after deploying)

## Screenshots checklist
- [ ] Empty state
- [ ] Validation message
- [ ] Dashboard with income and expenses
- [ ] After deleting a transaction
- [ ] Data still there after refresh
- [ ] Dark mode
- [ ] Category chart
- [ ] Exported CSV
- [ ] Mobile view (browser DevTools)
- [ ] GitHub repository and live site

## Functions explained
| Function | What it does |
|---|---|
| `$` | Finds an element by its id |
| `loadTransactions` | Reads saved JSON; returns an empty list if missing or damaged |
| `saveTransactions` | Stores the list in LocalStorage as JSON |
| `formatMoney` | Formats a number as rupees |
| `escapeHTML` | Prevents typed text from running as HTML (XSS) |
| `getTotal` | Uses `filter` and `reduce` to total one type |
| `renderSummary` | Updates the three cards |
| `renderList` | Sorts by date and builds the history using `map` |
| `renderChart` | Groups expenses by category and draws bars |
| `render` | Refreshes the whole screen |
| `validate` | Returns the first error message, if any |
| `addTransaction` | Reads the form, validates, saves, re-renders |
| `deleteTransaction` | Removes the clicked item using `filter` |
| `exportCSV` | Builds a CSV file and downloads it |
| `setTheme` | Switches and remembers light or dark mode |

## Viva questions
1. **What is the DOM?** The browser's tree of page elements, which JavaScript can read and change.
2. **let vs const?** `let` can be reassigned; `const` cannot.
3. **What is LocalStorage?** Browser storage for strings that stays after refresh or closing.
4. **Why JSON.stringify and JSON.parse?** LocalStorage stores only text.
5. **map, filter, reduce?** Transform each item; keep matching items; combine into one value.
6. **What is destructuring?** Pulling properties into variables, e.g. `({ amount }) => amount`.
7. **What is event delegation?** One listener on the parent list handles all delete buttons.
8. **Why preventDefault()?** It stops the form from reloading the page.
9. **How is it responsive?** Grid, Flexbox and media queries.
10. **How is the balance calculated?** Total income minus total expenses.
11. **Limitation?** Data stays only in that one browser; there is no server or login.

## AI assistance
The initial code and documentation were generated with Claude (AI), based on the project requirements.
(Add what you reviewed, tested and changed yourself.)
