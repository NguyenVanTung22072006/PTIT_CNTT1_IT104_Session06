"use strict";
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
class FullTimeJob extends Job {
    constructor() {
        super("Full Time");
    }
    calculateSalary() {
        return 5000000;
    }
}
class PartTimeJob extends Job {
    constructor(workingHours) {
        super("Part Time");
        this.workingHours = workingHours;
    }
    calculateSalary() {
        return this.workingHours * 30000;
    }
}
const fulltime = new FullTimeJob();
fulltime.printType();
console.log("Lương:", fulltime.calculateSalary().toLocaleString("vi-VN"), "VND");
const parttime = new PartTimeJob(120);
parttime.printType();
console.log("Lương:", parttime.calculateSalary().toLocaleString("vi-VN"), "VND");
