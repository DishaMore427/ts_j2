class Emp {
  name: string = "Disha";
  id: number = 19;
  salary: number = 120000;
  address: string = "abc";

  displayInfo(): void {
    console.log(
      this.name + " " + this.id + " " + this.salary + " " + this.address,
    );
  }
}
const e = new Emp();
console.log(e.displayInfo());
