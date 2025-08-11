interface changeSpeed {
    speedUp(amount: number): void;
    slowDown(amount: number): void;
    stop(): void;
}

class Vehicle implements changeSpeed {
    private speed: number;

    constructor(initialSpeed: number = 0) {
        this.speed = initialSpeed;
    }

    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`Tăng tốc: Tốc độ hiện tại là ${this.speed} km/h`);
    }

    slowDown(amount: number): void {
        if (this.speed - amount < 0) {
            this.speed = 0;
        } else {
            this.speed -= amount;
        }
        console.log(`Giảm tốc: Tốc độ hiện tại là ${this.speed} km/h`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Dừng lại: Tốc độ hiện tại là ${this.speed} km/h`);
    }
}

const car = new Vehicle();
car.speedUp(30);  
car.speedUp(20);  
car.slowDown(15); 
car.stop();   