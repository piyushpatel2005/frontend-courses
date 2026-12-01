function reverseArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i -= 1) {
    result.push(arr[i]);
  }
  return result;
}
const original = [1, 2, 3];
console.log(
  `reversed: ${reverseArray(original)} | ${reverseArray(["a", "b", "c"])} | [${reverseArray([])}]`,
);
console.log(`original: ${original}`);
