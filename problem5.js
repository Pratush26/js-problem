const test = [1, 2, 2, 3, 4, 4]
function unique(arr) {
    return [...new Set(arr)];
}
console.log(unique(test));