function sumfor(num:number[]):number {
  let sum = 0;
  for (let i = 0; i < num.length; i++) {
    sum += num[i];
  }
  return sum;
}

function sumwhile(num:number[]):number {
  let sum = 0;
  let i = 0;
  while (i < num.length) {
    sum += num[i];
    i++;
  }
  return sum;
}

function sumRecursion(num:number[]):number {
  if (num.length === 0) {
    return 0;
  }
  return num[0] + sumRecursion(num.slice(1));
}

function sumTheFunctionalWay(num:number[]):number {
  return num.reduce((a, b) => a + b, 0);
}

const numbers = [1, 2, 3, 4];
console.log(sumfor(numbers));
console.log(sumwhile(numbers));
console.log(sumRecursion(numbers));
console.log(sumTheFunctionalWay(numbers));
