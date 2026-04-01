class Students1 {
  name: String;
  studentId: number;
  grade: String;
  address: String;

  constructor(name: string, studentId: number, grade: String, address: string) {
    this.name = name;
    this.studentId = studentId;
    this.grade = grade;
    this.address = address;
  }
  displayInfo(): void {
    console.log(
      this.name + " " + this.studentId + " " + this.grade + " " + this.address,
    );
  }
}
const s4 = new Students1("Disha", 19, "A", "abc");
console.log(s4.displayInfo());
