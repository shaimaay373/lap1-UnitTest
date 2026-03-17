
//* problem 1
export const capitalizeText = (input) => {
  if (typeof input !== "string"){
    throw new TypeError("parameter should be string")
  };
  return input.toUpperCase();
};

//* problem 2
export const createArray = (number) => {
  const myArray = Array.from(Array(number).keys());
  return myArray;
};
//* problem 3
export function CheckPositivity(x){
  if(x>0){
    return true
  }else{
    return false
  }
};

//* problem 4
export const MathUtils = function () {};

MathUtils.prototype.sum = function (n1, n2) {
  if(typeof n1 !== "number" || typeof n2 !== "number"){
    throw new Error("must be numbers");
  }
  return n1 + n2;
};

MathUtils.sub = function(n1, n2){
  if(typeof n1 !== "number" || typeof n2 !== "number"){
    throw new Error("must be numbers");
  }
  return n1 - n2;
};


export  function Mult(x){
  if(x <= 0){
    throw new Error("x must be positive");
  }
  return x*2;
}