"use strict";
class Employee {
    name;
    eid;
    salary;
    address;
    constructor(name, eid, salary, address) {
        this.name = name;
        this.eid = eid;
        this.salary = salary;
        this.address = address;
    }
}
const ee = new Employee("Disha", 1028, 120000, "xyz");
console.log(ee);
