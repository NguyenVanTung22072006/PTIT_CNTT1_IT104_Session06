"use strict";
class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(`${this.getName()} co chieu rong = ${this.width}, chieu cao = ${this.height}`);
    }
}
const rect = new Rectangle("Hinh chu nhat", 5, 10);
rect.getSize();
