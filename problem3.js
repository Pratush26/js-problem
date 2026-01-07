const test = "madam"
function reverseStr(str) {
    let newStr = ""
    for (let i = str.length-1; i  >= 0; i--) newStr += str[i];
    return newStr
}
console.log(reverseStr(test) === test? true : false);