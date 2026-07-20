export const expensiveCalculation = (num: number) => {
  let result = 0;

  for (let i = 0; i < 100000000; i++) {
    result += Math.sqrt(i);
  }

  return result + num;
};