/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let current = 1;
  let i = 0;

  while (true) {
    if (i < arr.length && arr[i] === current) {
      i++;
    } else {
      k--;
      if (k === 0) {
        return current;
      }
    }
    current++;
  }
};

// console.log(findKthPositive([2,3,4,7,11],5));
console.log(findKthPositive([1,2,3,4],2));