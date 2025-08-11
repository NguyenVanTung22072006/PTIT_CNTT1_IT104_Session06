interface Animal {
    name: string;
    age: number;
    category: string;

    sound(): string;
    getDetails(): string;
    move(): void;
    feed(): void;
}

abstract class Animal implements Animal {
    name: string;
    age: number;
    category: string;
    fooType: string;

    constructor(name: string, age: number, category: string, fooType: string) {
        this.name = name;
        this.age = age;
        this.category = category;
        this.fooType = fooType;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Category: ${this.category}, Food Type: ${this.fooType}`;
    }

    // abstract sound(): string;
    // abstract move(): void;
    // abstract feed(): void;
}

class Mammal extends Animal {
    furColor: string;
    constructor(name: string, age: number, furColor: string) {
        super(name, age, "Mammal", "Mammal fooType");
        this.furColor = furColor;
    }
    move(): void {
        console.log("Phach phach");
    }
}
class Bird extends Animal {
    wingSpan: number;
    constructor(name: string, age: number, wingSpan: number) {
        super(name, age, "Bird", "Bird fooType");
        this.wingSpan = wingSpan;
    }
    move(): void {
        console.log("Vut vut");
    }
}

class Reptile extends Animal {
    venomous: boolean;
    constructor(name: string, age: number, venomous: boolean) {
        super(name, age, "Reptile", "Reptile fooType");
        this.venomous = venomous;
    }
    move(): void {
        console.log("Trườn trườn");
    }
}

const animals: Animal[] = [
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