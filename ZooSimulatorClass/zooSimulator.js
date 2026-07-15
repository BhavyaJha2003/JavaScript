class Animal{
    constructor(name, sound){
        this.name = name;
        this.sound = sound;
    }
    makeSound(){
       console.log(`${this.name} says ${this.sound}`)
    }
    introduce(){
       console.log(`I am ${this.name}`)
    }
}
let dog=new Animal("Dog", "Woof");
let cat=new Animal("Cat", "Meow");
let cow=new Animal("Cow", "Moo");
dog.introduce(); // I am Dog
dog.makeSound(); // Woof
cat.introduce(); // I am Cat
cat.makeSound(); // Meow
cow.introduce(); // I am Cow
cow.makeSound(); // Moo
console.log(dog.makeSound === cat.makeSound); // true

class Puppy extends Animal{
    constructor(name, sound, age){
        super(name, sound);
        this.age = age;
    }
    play(){
        console.log(`${this.name} is playing! Age: ${this.age}`)
    }
}
let p = new Puppy("sheru", "Yip", 1);
p.introduce(); // I am sheru
p.makeSound(); // Yip
p.play();      // sheru is playing! Age: 1