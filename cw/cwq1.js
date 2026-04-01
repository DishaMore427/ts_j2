"use strict";
class Emp {
    name = "Disha";
    id = 19;
    salary = 120000;
    address = "abc";
    displayInfo() {
        console.log(this.name + " " + this.id + " " + this.salary + " " + this.address);
    }
}
const e = new Emp();
console.log(e.displayInfo());
