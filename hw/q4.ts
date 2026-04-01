abstract class person1 {
  abstract getDetails(): string;
  abstract getrole(): string;
}

class Students2 extends person {
  getDetails(): string {
    return "abs";
  }
  getrole(): string {
    return "mnklk";
  }
}
const s2 = new Students();
console.log(s1.getDetails());
console.log(s1.getrole());
