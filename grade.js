// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 71) { 
  grade = "B";
} else if (score >= 51) {       
  grade = "C";
} else {
  grade = "D";
}
console.log (score);
console.log (grade); 

const result = score >= 51 ? "passed" : "not passed";
console.log(result);


switch (grade) {
    case "A":
        console.log("Excellent!!");
        break;

    case "B":
        console.log("Very good!");
        break;
        
    case "C":
        console.log("Good job!");
        break;

    default:
        console.log("Try again!");
}