const balance = document.getElementById('balance');
const moneyPlus = document.getElementById('money-plus');
const moneyMinus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');

const text = document.getElementById('text');
const amount = document.getElementById('amount');
const category = document.getElementById('category');
const currencySelect = document.getElementById('currency');
const toggleTheme = document.getElementById('toggle-theme');

// Load data
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let currency = localStorage.getItem('currency') || "₹";

// Apply saved currency
currencySelect.value = currency;

// Add Transaction
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value,
        category: category.value
    };

    transactions.push(transaction);
    updateLocalStorage();
    updateUI();

    text.value = "";
    amount.value = "";
});

// Display Transactions
function addTransactionDOM(t) {
    const li = document.createElement('li');
    li.classList.add(t.amount < 0 ? 'minus' : 'plus');

    li.innerHTML = `
        ${t.text} (${t.category})
        <span>${t.amount < 0 ? '-' : '+'}${currency}${Math.abs(t.amount)}</span>
        <button onclick="removeTransaction(${t.id})">x</button>
    `;

    list.appendChild(li);
}

// Update values
function updateValues() {
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((a, b) => a + b, 0);
    const income = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
    const expense = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);

    balance.innerText = `${currency}${total.toFixed(2)}`;
    moneyPlus.innerText = `+${currency}${income.toFixed(2)}`;
    moneyMinus.innerText = `${currency}${Math.abs(expense).toFixed(2)}`;
}

// Remove
function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    updateUI();
}

// Update UI
function updateUI() {
    list.innerHTML = "";
    transactions.forEach(addTransactionDOM);
    updateValues();
}

// LocalStorage
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Currency Change
currencySelect.addEventListener('change', (e) => {
    currency = e.target.value;
    localStorage.setItem('currency', currency);
    updateUI();
});

// Dark Mode
toggleTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Init
updateUI();