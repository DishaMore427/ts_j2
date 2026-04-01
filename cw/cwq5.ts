interface test {
  Marks(): number;
  id: number;
  name: string;
}
class result implements test {
  Marks(): number {
    return 90;
  }
  id: number = 19;
  name: string = "Disha";
}
const z = new result();
console.log("Marks:" + z.Marks() + " Id: " + "z.id" + " name: " + z.name);
