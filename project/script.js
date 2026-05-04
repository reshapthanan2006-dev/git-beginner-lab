
const balance = document.getElementById('balance');
const moneyPlus = document.getElementById('money-plus');
const moneyMinus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Get transactions from localStorage or empty array
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Add transaction
const addTransaction = (e) => {
    e.preventDefault();
    
    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please enter description and amount');
        return;
    }
    
    
    const transaction = {
        id: Date.now(), // Unique ID using timestamp
        text: text.value,
        amount: Number(amount.value) // Convert to number

    };
    
    transactions.push(transaction);
    updateLocalStorage();
    updateUI();
    
    // Clear form
    text.value = '';
    amount.value = '';
}

// Display transaction in history list
const addTransactionToDOM = (transaction) => {
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');
    
   
    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
    
    item.innerHTML = `
        ${transaction.text} 
        <span>${sign}Rs. ${Math.abs(transaction.amount).toFixed(2)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">X</button>
    `;
    
    list.appendChild(item);
}

// Calculate balance, income, expense
const updateValues = () => {
    const amounts = transactions.map(transaction => transaction.amount);
    
    // Total balance
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    
    // Total income: +
    const income = amounts
        .filter(item => item > 0) 
        .reduce((acc, item) => (acc= acc +item), 0)
        .toFixed(2);
    
    // Total expense: -
    const expense = (
        amounts
            .filter(item => item < 0)
            .reduce((acc, item) => (acc =acc + item), 0) * -1
        ).toFixed(2);
    
    balance.innerText = `Rs. ${total}`;
    moneyPlus.innerText = `+Rs. ${income}`;
    moneyMinus.innerText = `-Rs. ${expense}`;
}

// Remove transaction
const removeTransaction = (id) => {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    updateUI();
}

// Save to localStorage
const updateLocalStorage = () => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Update UI - refreshes everything
const updateUI = () => {
    list.innerHTML = '';
    
    if (transactions.length === 0) {
        list.innerHTML = '<li class="empty-msg">No transactions yet. Add one above!</li>';
    } else {
        transactions.forEach(addTransactionToDOM);
    }
    
    updateValues();
}

// Event listener
form.addEventListener('submit', addTransaction);

// Initial load
updateUI();