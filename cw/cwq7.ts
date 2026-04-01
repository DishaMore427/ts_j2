abstract class Abc {
  abstract meth1(): string;
  abstract meth2(): string;
}
interface efg extends Abc {
  meth3(): string;
  meth4(): string;
}
class xyz implements efg {
  meth3(): string {
    return "meth1 from abstract class";
  }
  meth4(): string {
    return "meth2 from abstract class";
  }
  meth1(): string {
    return "meth1 from interface";
  }
  meth2(): string {
    return "meth1 from interface";
  }
}

const y = new xyz();
console.log(y.meth1());
console.log(y.meth2());
console.log(y.meth3());
console.log(y.meth4());
