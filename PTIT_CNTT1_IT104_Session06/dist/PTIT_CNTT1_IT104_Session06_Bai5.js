"use strict";
class Vehicle {
    constructor(initialSpeed = 0) {
        this.speed = initialSpeed;
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`Tăng tốc: Tốc độ hiện tại là ${this.speed} km/h`);
    }
    slowDown(amount) {
        if (this.speed - amount < 0) {
            this.speed = 0;
        }
        else {
            this.speed -= amount;
        }
        console.log(`Giảm tốc: Tốc độ hiện tại là ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Dừng lại: Tốc độ hiện tại là ${this.speed} km/h`);
    }
}
const car = new Vehicle();
car.speedUp(30);
car.speedUp(20);
car.slowDown(15);
car.stop();
