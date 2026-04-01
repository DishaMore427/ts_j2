"use strict";
class Course {
    coursename;
    coursecode;
    instructor;
    constructor(coursename, coursecode, instructor) {
        this.coursename = coursename;
        this.coursecode = coursecode;
        this.instructor = instructor;
    }
}
const c = new Course("java", 123, "xyz");
console.log(c);
