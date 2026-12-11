
// Get HTML elements
const taskForm = document.getElementById("taskForm");
const tasksContainer = document.getElementById("tasksContainer");

// Load saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display all tasks
function displayTasks() {

    tasksContainer.innerHTML = "";

    if (tasks.length === 0) {
        tasksContainer.innerHTML = "<p>No tasks available.</p>";
        return;
    }

    tasks.forEach(function(task) {

        const taskCard = document.createElement("div");
        taskCard.className = "task-card";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "No description";

        const priority = document.createElement("p");
        priority.className = "priority";
        priority.textContent = "Priority: " + task.priority;

        const dueDate = document.createElement("p");
        dueDate.textContent = "Due Date: " + (task.date || "Not specified");

        taskCard.append(title, description, priority, dueDate);
        tasksContainer.appendChild(taskCard);
    });
}

// Add a new task
function addTask(event) {

    event.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value.trim();
    const priority = document.getElementById("taskPriority").value;
    const date = document.getElementById("taskDate").value;

    // Validate task title
    if (title === "") {
        alert("Please enter a task title.");
        return;
    }

    // Create task object
    const newTask = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        date: date
    };

    // Add task to array
    tasks.push(newTask);

    // Save and display tasks
    saveTasks();
    displayTasks();

    // Clear form
    taskForm.reset();

    alert("Task added successfully!");
}

// Form submission event
taskForm.addEventListener("submit", addTask);

// Display saved tasks when page loads
displayTasks();
