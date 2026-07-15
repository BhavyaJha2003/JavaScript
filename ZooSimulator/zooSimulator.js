function Animal(name, sound){
    this.name = name;
    this.sound = sound;
}
Animal.prototype.makeSound = function(){
    console.log(`${this.name} says ${this.sound}`)

}
Animal.prototype.introduce= function(){
    console.log(`I am ${this.name}`)
}
Animal.prototype.legs = 4;

let dog = new Animal("Dog", "Woof");
   let cat = new Animal("Cat", "Meow");
   let cow = new Animal("Cow", "Moo");
   dog.legs = 3;
   
   
   cat.introduce(); // I am Cat
   cat.makeSound(); // Meow
   dog.introduce(); // I am Dog
   dog.makeSound(); // Woof
   cow.introduce(); // I am Cow
   cow.makeSound(); // Moo
   console.log(dog.hasOwnProperty("name"));       // true
   console.log(dog.hasOwnProperty("makeSound"));   // false
   console.log(cat.legs); //4
   console.log(dog.legs); //3
   console.log(dog.makeSound === cat.makeSound); // you predicted and confirmed this