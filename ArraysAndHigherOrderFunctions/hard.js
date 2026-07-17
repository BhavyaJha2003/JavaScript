let words = ["apple", "car", "elephant", "dog"];
let joined = words.reduce(function(accumulator, currentValue){
    if(accumulator === ""){return currentValue;}
    else
    return accumulator + "," + currentValue;
},"");
console.log(joined.trim());