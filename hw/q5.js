"use strict";
class student1 {
    markAttendance(ispresent) {
        if (ispresent) {
            console.log("Student is present");
        }
        else {
            console.log("Student is absent");
        }
    }
}
const a = new student1();
console.log(a.markAttendance(true));
