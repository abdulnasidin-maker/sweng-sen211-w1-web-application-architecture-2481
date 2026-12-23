# Lab 1: Web Application Architecture & JavaScript Fundamentals

**Course:** SEN 211 · Web Application Development & Enterprise Java Backend Engineering  
**Due:** Sunday 27 December 2026  
**Marks:** 100

## Overview

> **Learning Objectives**
>
> - Explain the client-server architecture of modern web applications across presentation, logic, and data tiers.
> - Apply modern JavaScript (ES6+) syntax including block-scoped variables, functions, arrays, objects, and control structures.
> - Dynamically manipulate the Document Object Model (DOM) and handle browser events with input validation.

#### 1.1 Theoretical Background

A web application distributes functionality between a client (typically a web browser) and one or more servers communicating over HTTP/HTTPS. The client renders HTML structure, applies CSS presentation rules, and executes JavaScript to handle user interactions asynchronously. The application server receives HTTP requests, enforces business logic, and communicates with a persistent database management system.

In JavaScript, block-scoped declarations using const (for bindings that are not reassigned) and let (for mutable bindings) replace legacy function-scoped var declarations. Functions, arrow functions, array transformation helpers, and object literals provide expressive mechanisms for modeling client-side state.

## Exercises

### Exercise 1.1: Web Application Request–Response Architecture Trace (34 marks)

1. Launch a modern web browser (Chrome, Edge, or Firefox) and open Developer Tools (F12) to the Network tab.
1. Navigate to any interactive web application (such as a university portal or search interface) and trigger an action that fetches or submits data.
1. Inspect the resulting network transaction and document: (a) Request URL, (b) HTTP Method, (c) Response Status Code, (d) Request/Response Content-Type headers, and (e) Response payload format.
1. Draw a labeled three-tier architectural diagram illustrating how the Browser, Web/Application Server, and Database interact during that transaction.

### Exercise 1.2: JavaScript Syntax, Functions & Data Modeling (33 marks)

Create a script file named js_basics.js and implement the following specifications:

1. Declare constants for course metadata: courseCode = "SEN211", level = 200, and isCore = true.
1. Define an array of at least five student record objects, each containing id, matricNo, name, and score.
1. Implement a function evaluateClass(students) that calculates the class average score, determines each student's grade (A: 70–100, B: 60–69, C: 50–59, D: 45–49, F: 0–44), and returns a summary object containing averageScore and gradedStudents.
1. Print a formatted grade report to the console using ES6 template literals (`...`).

```javascript
// Starter Structure: js_basics.js
const courseCode = "SEN211";
const level = 200;

const students = [
  { id: 1, matricNo: "2024/1/90101SE", name: "Amina Bello", score: 78 },
  { id: 2, matricNo: "2024/1/90102SE", name: "Chinedu Okafor", score: 64 },
  { id: 3, matricNo: "2024/1/90103SE", name: "Ibrahim Musa", score: 48 }
];

function computeGrade(score) {
  // Implement grading logic here
}

function evaluateClass(records) {
  // Compute average and map graded records
}
```

### Exercise 1.3: Interactive DOM Task Manager (33 marks)

Create index.html and app.js to build a client-side laboratory task tracker:

1. Include a text input field, an Add Task button, a status filter dropdown (All, Pending, Completed), and an unordered list (<ul>) container.
1. Validate user input on submission: reject empty or whitespace-only entries and display an inline error message below the input field without reloading the page.
1. For valid entries, dynamically create a list item containing the task title, a Complete/Undo toggle button, and a Delete button.
1. Ensure the filter dropdown dynamically updates visible tasks based on completion state.

## Deliverables

- Submission Files: Submit index.html, app.js, js_basics.js, and a screenshot of your Network tab trace.
- Reflection Question: Why should client-side JavaScript validation always be paired with server-side validation in a production web application?

## How to submit

1. Put each exercise in its own folder or package (for example `exercise_1_1/`).
2. Commit and push your work to the `main` branch. The build check runs on every push.
3. Add any written answers (reflections, explanations) to `ANSWERS.md` in this repository.
4. Open the lab in SWENG LAB and click **Submit for marking**. Your code is marked against these exercises.

---

*SWENG LAB · Software Engineering Laboratory*
