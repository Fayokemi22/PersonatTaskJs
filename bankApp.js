let balance = 1000;
const pin = "1234";

function deposit(amount) {
  balance = balance + amount;
  return balance;
}

function withdraw(amount, enteredPin) {
  if (enteredPin !== pin) {
    return "Wrong PIN";
  }
  if (amount > balance) {
    return "Insufficient funds";
  }
  balance = balance - amount;
  return balance;
}

function resetBalance() {
  balance = 1000;
}

module.exports = { deposit, withdraw, resetBalance };