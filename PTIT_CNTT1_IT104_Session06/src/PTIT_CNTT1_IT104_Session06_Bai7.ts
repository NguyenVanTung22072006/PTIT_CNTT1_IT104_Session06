class Student2 {
    id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    toString(): string {
        return `ID: ${this.id}, Name: ${this.name}`;
    }
}

class Classroom2 {
    students: Student2[];
    allStudents: Student2[];

    constructor() {
        this.students = [];      
        this.allStudents = []; 
    }
    addStudent(student: Student2): void {
        this.students.push(student);
        this.allStudents.push(student); 
    }
    removeStudent(id: number): void {
        const index = this.students.findIndex((s: Student2) => s.id === id);
        if (index !== -1) {
            this.students.splice(index, 1);
            console.log(`Đã xóa học sinh ID ${id} khỏi lớp.`);
        }
    }
    editStudent(id: number, newName: string): void {
        const student = this.students.find((s: Student2) => s.id === id);
        if (student) {
            student.name = newName;
            console.log(`Đã sửa thông tin học sinh ID ${id}.`);
        }
    }
    showStudents(): void {
        if (this.students.length === 0) {
            console.log("Không có học sinh nào trong lớp.");
            return;
        }
        this.students.forEach((s: Student2) => console.log(s.toString()));
    }
}
let classA2 = new Classroom2();
let s1_2 = new Student2(1, "An");
let s2_2 = new Student2(2, "Bình");
let s3_2 = new Student2(3, "Châu");
classA2.addStudent(s1_2);
classA2.addStudent(s2_2);
classA2.addStudent(s3_2);
classA2.showStudents();
classA2.removeStudent(2);
classA2.showStudents();
classA2.editStudent(3, "Châu Updated");
classA2.showStudents();
