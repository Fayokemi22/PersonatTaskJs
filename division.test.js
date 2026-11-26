const divide = require("./division");

test("divides 6 by 2", () => {
  expect(divide(6, 2)).toBe(3);
});

test("throws on divide by zero", () => {
  expect(() => divide(6, 0)).toThrow("Cannot divide by zero");
});