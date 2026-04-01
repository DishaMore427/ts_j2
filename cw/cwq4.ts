abstract class Abcd {
  abstract meth1(): string;
  abstract meth2(): string;
}
class pqr extends Abcd {
  meth1(): string {
    return "abstract meth1";
  }
  meth2(): string {
    return "abstract meth2";
  }
}
const x = new pqr();
console.log(x.meth1());
console.log(x.meth2());
