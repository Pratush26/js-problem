const test = [5, 1, 9, 3]
function Mx(arr) {
    arr.sort((a, b) => b - a)
    return arr[0];
}
console.log(Mx(test));