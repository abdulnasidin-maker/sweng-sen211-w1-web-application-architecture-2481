// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const errorMessage = document.getElementById("errorMessage");
const taskFilter = document.getElementById("taskFilter");
const taskList = document.getElementById("taskList");

// Store tasks
let tasks = [];
// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        errorMessage.textContent = "Please enter a task.";
        return;
    }

    errorMessage.textContent = "";

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks();
}
// Function to display tasks
function displayTasks() {
    taskList.innerHTML = "";

    const filterValue = taskFilter.value;

    const filteredTasks = tasks.filter(task => {
        if (filterValue === "pending") {
            return !task.completed;
        } else if (filterValue === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {
        const listItem = document.createElement("li");

        listItem.textContent = task.text;

        if (task.completed) {
            listItem.style.textDecoration = "line-through";
        }

        const toggleBtn = document.createElement("button");
        toggleBtn.textContent = task.completed ? "Undo" : "Complete";
        toggleBtn.onclick = () => toggleTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(task.id);

        listItem.appendChild(toggleBtn);
        listItem.appendChild(deleteBtn);

        taskList.appendChild(listItem);
    });
}
// Function to complete or undo a task
function toggleTask(taskId) {
    tasks = tasks.map(task => {
        if (task.id === taskId) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    displayTasks();
}

// Function to delete a task
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);

    displayTasks();
}
// Event listener for Add Task button
addTaskBtn.addEventListener("click", addTask);

// Event listener for task filter
taskFilter.addEventListener("change", displayTasks);