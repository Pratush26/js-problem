const test = [1, 2, 3, 4, 5, 6]
function Even(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) if(arr[i]%2 === 1) newArr.push(arr[i]);
    return newArr;
}
console.log(Even(test));