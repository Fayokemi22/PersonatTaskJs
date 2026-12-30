const { deposit, withdraw, resetBalance } = require("./bankApp");

beforeEach(() => {
  resetBalance();
});

test("deposit", () => {
  expect(deposit(1000)).toBe(2000);
});

test("withdraw", () => {
  expect(withdraw(300, "1234")).toBe(700);
});

test("withdraw with wrong pin", () => {
  expect(withdraw(300, "0000")).toBe("Wrong PIN");
});

test("withdraw with insufficient funds", () => {
  expect(withdraw(2000, "1234")).toBe("Insufficient funds");
});