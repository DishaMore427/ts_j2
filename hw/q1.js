"use strict";
class Students1 {
    name;
    studentId;
    grade;
    address;
    constructor(name, studentId, grade, address) {
        this.name = name;
        this.studentId = studentId;
        this.grade = grade;
        this.address = address;
    }
    displayInfo() {
        console.log(this.name + " " + this.studentId + " " + this.grade + " " + this.address);
    }
}
const s4 = new Students1("Disha", 19, "A", "abc");
console.log(s4.displayInfo());
