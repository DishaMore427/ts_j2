"use strict";
class Abc {
}
class pqr extends Abc {
    meth1() {
        return "abstract meth1";
    }
    meth2() {
        return "abstract meth2";
    }
}
const x = new pqr();
console.log(x.meth1());
console.log(x.meth2());
