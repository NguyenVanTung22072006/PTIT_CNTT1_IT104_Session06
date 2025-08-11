"use strict";
class Animal {
    constructor(name, age, category, fooType) {
        this.name = name;
        this.age = age;
        this.category = category;
        this.fooType = fooType;
    }
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Category: ${this.category}, Food Type: ${this.fooType}`;
    }
}
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, "Mammal", "Mammal fooType");
        this.furColor = furColor;
    }
    move() {
        console.log("Phach phach");
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, "Bird", "Bird fooType");
        this.wingSpan = wingSpan;
    }
    move() {
        console.log("Vut vut");
    }
}
class Reptile extends Animal {
    constructor(name, age, venomous) {
        super(name, age, "Reptile", "Reptile fooType");
        this.venomous = venomous;
    }
    move() {
        console.log("Trườn trườn");
    }
}
const animals = [
    new Mammal("Lion", 5, "Golden"),
    new Bird("Parrot", 2, 25),
    new Reptile("Snake", 3, true)
];
animals.forEach(animal => {
    console.log(animal.getDetails());
    console.log(`Sound: ${animal.sound()}`);
    animal.move();
    animal.feed();
    console.log('---');
});
