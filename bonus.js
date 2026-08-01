var findKthPositive = function (arr, k) {
  let missingArray = [];
  let current = 0;

  let i = 1;
  while (missingArray.length < k) {
    if (!arr.includes(i)) {
      missingArray.push(i);
    }
    i++;
  }

  console.log(missingArray[k - 1]);

  return missingArray[k - 1];
};

findKthPositive([1, 2, 3, 4], 2);
