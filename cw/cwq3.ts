class Employee {
  name: String;
  eid: number;
  salary: number;
  address: string;

  constructor(name: string, eid: number, salary: number, address: string) {
    this.name = name;
    this.eid = eid;
    this.salary = salary;
    this.address = address;
  }
}
const ee = new Employee("Disha", 1028, 120000, "xyz");
console.log(ee);
