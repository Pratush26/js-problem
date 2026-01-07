function vowelCounter(str) {
    let count = 0
    for (let i = str.length - 1; i >= 0; i--) {
        if (str[i] === 'A' ||
            str[i] === 'E' ||
            str[i] === 'I' ||
            str[i] === 'O' ||
            str[i] === 'U' ||
            str[i] === 'a' ||
            str[i] === 'e' ||
            str[i] === 'i' ||
            str[i] === 'o' ||
            str[i] === 'u') count++;
    }
    return count
}
console.log(vowelCounter("programming"));
