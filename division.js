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

function average(a,b){
  return (a +b)/2;
}

module.exports = { divide, multiply , substract, average};