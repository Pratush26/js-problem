const test = [5, 1, 9, 3]
function addition(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) sum += arr[i];
    return sum;
}
console.log(addition(test));