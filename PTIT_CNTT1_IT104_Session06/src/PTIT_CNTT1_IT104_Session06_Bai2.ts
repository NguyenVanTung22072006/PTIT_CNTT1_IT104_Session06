abstract class Job {
    type: string;
    constructor(type: string) {
        this.type = type;
    }
    printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }
    abstract calculateSalary(): number;
}
class FullTimeJob extends Job {
    constructor() {
        super("Full Time");
    }
    calculateSalary(): number {
        return 5000000;
    }
}
class PartTimeJob extends Job {
    private workingHours: number;
    constructor(workingHours: number) {
        super("Part Time");
        this.workingHours = workingHours;
    }
    calculateSalary(): number {
        return this.workingHours * 30000;
    }
}

const fulltime = new FullTimeJob();
fulltime.printType();
console.log("Lương:", fulltime.calculateSalary().toLocaleString("vi-VN"), "VND");
const parttime = new PartTimeJob(120);
parttime.printType();
console.log("Lương:", parttime.calculateSalary().toLocaleString("vi-VN"), "VND");
