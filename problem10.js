let result = [];

for (let i = 1; i <= 20; i++) {
    if (i % 15 === 0) result.push("PingPong");
    else if (i % 5 === 0) result.push("Pong");
    else if (i % 3 === 0) result.push("Ping");
    else result.push(i);
}

console.log(result.join(", "));