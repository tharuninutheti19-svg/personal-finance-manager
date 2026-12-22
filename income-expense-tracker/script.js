// Keys used to save data in the browser
const STORAGE_KEY = 'transactions';
const THEME_KEY = 'theme';

// Shortcut for getElementById
const $ = (id) => document.getElementById(id);

// Load saved transactions (empty list if nothing saved or data is damaged)
const loadTransactions = () => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

let transactions = loadTransactions();

const saveTransactions = () =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));

const formatMoney = (value) =>
  value.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

// Stop user text from being treated as HTML
const escapeHTML = (text) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Add up all amounts of one type
const getTotal = (type) =>
  transactions
    .filter((t) => t.type === type)
    .reduce((sum, { amount }) => sum + amount, 0);

const renderSummary = () => {
  const income = getTotal('income');
  const expense = getTotal('expense');
  $('totalIncome').textContent = formatMoney(income);
  $('totalExpense').textContent = formatMoney(expense);
  $('balance').textContent = formatMoney(income - expense);
};

const renderList = () => {
  $('empty').hidden = transactions.length > 0;
  $('list').innerHTML = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ id, description, amount, type, category, date }) => `
      <li class="item">
        <div class="info">
          <strong>${escapeHTML(description)}</strong>
          <small>${escapeHTML(category)} | ${escapeHTML(date)} | ${type === 'income' ? 'Income' : 'Expense'}</small>
        </div>
        <span class="amount ${type}">${type === 'income' ? '+' : '-'}${formatMoney(amount)}</span>
        <button type="button" class="delete" data-id="${id}" aria-label="Delete ${escapeHTML(description)}">Delete</button>
      </li>`)
    .join('');
};

// Category summary drawn as CSS bars
const renderChart = () => {
  const totals = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, { category, amount }) => {
      acc[category] = (acc[category] || 0) + amount;
      return acc;
    }, {});
  const max = Math.max(...Object.values(totals));
  $('chart').innerHTML = Object.entries(totals)
    .map(([category, total]) => `
      <div class="bar-row">
        <span>${escapeHTML(category)}</span>
        <div class="track"><div class="bar" style="width:${(total / max) * 100}%"></div></div>
        <span>${formatMoney(total)}</span>
      </div>`)
    .join('') || '<p>No expenses to show yet.</p>';
};

const render = () => {
  renderSummary();
  renderList();
  renderChart();
};

// Return an error message, or an empty string if the input is valid
const validate = ({ description, amount, type, category, date }) => {
  if (!description) return 'Please enter a description.';
  if (!Number.isFinite(amount) || amount <= 0) return 'Amount must be a positive number.';
  if (!type) return 'Please select a type.';
  if (!category) return 'Please select a category.';
  if (!date) return 'Please choose a date.';
  return '';
};

const addTransaction = (event) => {
  event.preventDefault();
  const transaction = {
    id: Date.now(),
    description: $('description').value.trim(),
    amount: Number($('amount').value),
    type: $('type').value,
    category: $('category').value,
    date: $('date').value,
  };
  const message = validate(transaction);
  $('error').textContent = message;
  if (message) return;

  transactions = [...transactions, transaction];
  saveTransactions();
  render();
  $('form').reset();
};

// One listener on the list handles every delete button
const deleteTransaction = ({ target }) => {
  if (!target.matches('.delete')) return;
  transactions = transactions.filter((t) => t.id !== Number(target.dataset.id));
  saveTransactions();
  render();
};

const exportCSV = () => {
  if (!transactions.length) {
    alert('There are no transactions to export.');
    return;
  }
  // Quote each value; a leading ' stops spreadsheets running it as a formula
  const toCell = (value) => {
    const text = String(value).replace(/^[=+\-@]/, "'$&");
    return `"${text.replace(/"/g, '""')}"`;
  };
  const rows = transactions.map(({ date, description, category, type, amount }) =>
    [date, description, category, type, amount].map(toCell).join(','));
  const csv = ['Date,Description,Category,Type,Amount', ...rows].join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
  link.download = 'transactions.csv';
  link.click();
  URL.revokeObjectURL(link.href);
};

const setTheme = (theme) => {
  document.body.classList.toggle('dark', theme === 'dark');
  $('themeToggle').textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  localStorage.setItem(THEME_KEY, theme);
};

$('form').addEventListener('submit', addTransaction);
$('list').addEventListener('click', deleteTransaction);
$('exportBtn').addEventListener('click', exportCSV);
$('themeToggle').addEventListener('click', () =>
  setTheme(document.body.classList.contains('dark') ? 'light' : 'dark'));

setTheme(localStorage.getItem(THEME_KEY) || 'light');
render();
