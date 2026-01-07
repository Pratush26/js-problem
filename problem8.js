function Capital(str) {
    return str.split(' ').map(e => e[0].toUpperCase()+e.slice(1)).join(' ')
}
console.log(Capital("hello world"));
