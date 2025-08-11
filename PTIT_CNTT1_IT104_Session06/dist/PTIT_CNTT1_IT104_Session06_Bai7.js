"use strict";
class Student2 {
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
    showInfo() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Age: ${this.age}`);
    }
}
class Classroom2 {
    constructor() {
        this.students = []; // học sinh hiện tại
        this.allStudents = []; // tất cả học sinh từng thuộc lớp
    }
    addStudent(student) {
        this.students.push(student);
        this.allStudents.push(student); // lưu cả vào danh sách tổng
    }
    removeStudent(id) {
        const index = this.students.findIndex(s => s.id === id);
        if (index !== -1) {
            this.students.splice(index, 1); // xóa khỏi lớp
            console.log(`Đã xóa học sinh ID ${id} khỏi lớp.`);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${id} trong lớp.`);
        }
    }
    editStudent(id, newName, newAge) {
        const student = this.students.find(s => s.id === id);
        if (student) {
            student.name = newName;
            student.age = newAge;
            console.log(`Đã sửa thông tin học sinh ID ${id}.`);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${id} để sửa.`);
        }
    }
    showStudents() {
        console.log("=== Students in class ===");
        if (this.students.length === 0) {
            console.log("Không có học sinh nào trong lớp.");
            return;
        }
        this.students.forEach(s => s.showInfo());
    }
}
// --- Test ---
let classA2 = new Classroom2();
let s1_2 = new Student2(1, "An", 18);
let s2_2 = new Student2(2, "Bình", 17);
let s3_2 = new Student2(3, "Châu", 19);
classA2.addStudent(s1_2);
classA2.addStudent(s2_2);
classA2.addStudent(s3_2);
classA2.showStudents();
classA2.removeStudent(2);
classA2.showStudents();
classA2.editStudent(3, "Châu Updated", 20);
classA2.showStudents();
