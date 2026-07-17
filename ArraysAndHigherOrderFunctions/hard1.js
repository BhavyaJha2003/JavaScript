let logs = ["error", "info", "error", "warn", "error", "info"];

let counts = logs.reduce(function(accumulator, currentValue) {
    if (accumulator[currentValue] === undefined) {
        accumulator[currentValue] = 1;
    } else {
        accumulator[currentValue] = accumulator[currentValue] + 1;
    }
    return accumulator;
}, {});

console.log(counts);
// { error: 3, info: 2, warn: 1 }