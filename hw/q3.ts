class Course1 {
  coursename: String;
  coursecode: number;
  instructor: String;

  constructor(coursename: string, coursecode: number, instructor: String) {
    this.coursename = coursename;
    this.coursecode = coursecode;
    this.instructor = instructor;
  }
}

const c1 = new Course1("java", 123, "xyz");
console.log(c1);
