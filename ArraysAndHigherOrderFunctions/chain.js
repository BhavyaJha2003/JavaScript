let cart = [{item: "pen", price: 10}, {item: "book", price: 250}, {item: "bag", price: 800}];
let chain = cart.filter(cart=> cart.price >100).map(cart=> cart.item)
console.log(chain)