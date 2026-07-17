let nums = [3, 8, 15, 22, 40];
let sum = nums.reduce(function(accumulator, currentValue){
    return accumulator + currentValue;
})
console.log(sum)