function factorial(val) {
    if(val <= 1) return 1;
    return factorial(val-1)*val
}
console.log(factorial(5));
