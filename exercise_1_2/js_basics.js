// Course Information
const courseCode = "SEN211";
const level = 200;
const isCore = true;
// Student Records
const students = [
    {
        id: 1,
        matricNo: "2025/1/103516SW",
        name: "Abdussalam Nasiru Nasidi",
        score: 100
    },
    {
        id: 2,
        matricNo: "2025/1/103517SW",
        name: "Abdulmajid Salihu",
        score: 75
    },
    {
        id: 3,
        matricNo: "2025/1/103518SW",
        name: "Abdurrahman Zubair",
        score: 65
    },
    {
        id: 4,
        matricNo: "2025/1/103519SW",
        name: "Abdulbaaqee Olamilekan",
        score: 55
    },
    {
        id: 5,
        matricNo: "2025/1/103520SW",
        name: "Ahmad Imran",
        score: 42
    }
];

// Function to calculate student grade
function computeGrade(score) {
    if (score >= 70 && score <= 100) {
        return "A";
    } else if (score >= 60 && score <= 69) {
        return "B";
    } else if (score >= 50 && score <= 59) {
        return "C";
    } else if (score >= 45 && score <= 49) {
        return "D";
    } else if (score >= 0 && score <= 44) {
        return "F";
    }
}

// Function to evaluate the entire class
function evaluateClass(students) {
    let totalScore = 0;

    const gradedStudents = students.map(student => {
        totalScore += student.score;

        return {
            ...student,
            grade: computeGrade(student.score)
        };
    });

    const averageScore = totalScore / students.length;

    return {
        averageScore,
        gradedStudents
    };
}

// Generate and display the class report
const result = evaluateClass(students);

console.log(`COURSE GRADE REPORT`);
console.log(`Course Code: ${courseCode}`);
console.log(`Level: ${level}`);
console.log(`Core Course: ${isCore}`);

console.log("\nSTUDENT RESULTS");

result.gradedStudents.forEach(student => {
    console.log(`
ID: ${student.id}
Matric Number: ${student.matricNo}
Name: ${student.name}
Score: ${student.score}
Grade: ${student.grade}
----------------------------`);
});

console.log(`Class Average: ${result.averageScore.toFixed(2)}`);