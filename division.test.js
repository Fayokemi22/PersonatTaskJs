// const divide = require("./division");
// const multiply = require("./division");

const { divide, multiply, substract, average } = require("./division");

test("divides 6 by 2", () => {
  expect(divide(6, 2)).toBe(3);
});

test("throws Cannot divide by zero", () => {
  expect(() => divide(6, 0)).toThrow("Cannot divide by zero");
});



test("multiply 6 by 2", ()=>{
expect(multiply(6,2)).toBe(12);

});

test("subtract  2 from 6", () =>{
  expect(substract(6,2)).toBe (4);

})

test("average of 2 and  6", ()=>{
expect(average(6,2)).toBe(4);

})

