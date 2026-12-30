const Calculator = require("./calculator");

describe("Calculator", () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  test("adds two numbers", () => {
    expect(calc.add(2, 3)).toBe(5);
  });

  test("subtracts two numbers", () => {
    expect(calc.subtract(6, 2)).toBe(4);
  });

  test("multiplies two numbers", () => {
    expect(calc.multiply(6, 2)).toBe(12);
  });

  test("divides two numbers", () => {
    expect(calc.divide(6, 2)).toBe(3);
  });

  test("throws when dividing by zero", () => {
    expect(() => calc.divide(5, 0)).toThrow("Cannot divide by zero");
  });

  test("handles negative numbers", () => {
    expect(calc.add(-2, -3)).toBe(-5);
  });

  test("adds decimals correctly", () => {
    expect(calc.add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});
