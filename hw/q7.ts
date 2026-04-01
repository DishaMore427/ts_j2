abstract class institute1 {
  abstract getInstitureType(): string;
}
interface management extends institute1 {
  addstudent(): string;
  removeStudent(): string;
}
class school1 implements management {
  addstudent(): string {
    return "Add Student Meth";
  }
  removeStudent(): string {
    return "remove student meth";
  }
  getInstitureType(): string {
    return "abstract class meth";
  }
}
const b1 = new school1();
console.log(b1.addstudent());
console.log(b1.removeStudent());
console.log(b1.getInstitureType());
