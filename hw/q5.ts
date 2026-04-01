interface Attendance {
  markAttendance(ispresent: boolean): void;
}
class student0 implements Attendance {
  markAttendance(ispresent: boolean): void {
    if (ispresent) {
      console.log("Student is present");
    } else {
      console.log("Student is absent");
    }
  }
}
const a1 = new student1();
console.log(a.markAttendance(true));
