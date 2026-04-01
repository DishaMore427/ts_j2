"use strict";
class Abc {
}
class xyz {
    meth3() {
        return "meth1 from abstract class";
    }
    meth4() {
        return "meth2 from abstract class";
    }
    meth1() {
        return "meth1 from interface";
    }
    meth2() {
        return "meth1 from interface";
    }
}
const y = new xyz();
console.log(y.meth1());
console.log(y.meth2());
console.log(y.meth3());
console.log(y.meth4());
