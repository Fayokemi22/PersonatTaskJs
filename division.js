function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

function multiply(a,b){
    return a * b;
}
function substract(a,b){
  return a - b ;
}

module.exports = { divide, multiply , substract};