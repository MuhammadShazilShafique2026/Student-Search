// Array containing 10 student names
let students = [
    "Ali",
    "Aliyan",
    "Adil",
    "Shazil",
    "Abusufyan",
    "Usman",
    "Muzammil",
    "Hamza",
    "Zain",
    "Mudassir"
];

// Ask the user to enter a name
let searchName = prompt("Enter student name:");

let found = false;

// Search using for loop
for (let i = 0; i < students.length; i++) {

    if (students[i] === searchName) {
        found = true;
        break;
    }
}

// Display result
if (found) {
    alert("Student Found");
} else {
    alert("Student Not Found");
}