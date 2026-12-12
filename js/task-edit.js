const params = new URLSearchParams(window.location.search);

const taskId = params.get("id");

const editForm = document.getElementById("edit-task-form");

const titleInput = document.getElementById("edit-title");
const descriptionInput = document.getElementById("edit-description");
const assigneeInput = document.getElementById("edit-assignee");
const statusInput = document.getElementById("edit-status");

// Load members
function populateMembers() {
    TEAM_MEMBERS.forEach(member => {
        const option = document.createElement("option");

        option.value = member.id;
        option.textContent = member.name;

        assigneeInput.appendChild(option);
    });
}

// Find task
function findTask() {
    return getTasks().find(task => task.id === taskId);
}

// Load existing task details
function loadTaskDetails() {
    const task = findTask();

    if (!task) {
        alert("Task not found!");

        editForm.style.display = "none";

        return false;
    }

    titleInput.value = task.title;
    descriptionInput.value = task.description || "";

    // Support older tasks assigned using member names
    const member = TEAM_MEMBERS.find(
        item => item.id === task.assignee ||
                item.name === task.assignee
    );

    assigneeInput.value = member
        ? member.id
        : "";

    statusInput.value = task.status || "Pending";
    document.getElementById("priority-select").value = getPriority(task);

    return true;
}

// Save updated task
editForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const task = findTask();

    if (!task) {
        alert("Task no longer exists.");
        return;
    }

    const title = titleInput.value.trim();

    if (!title || !assigneeInput.value) {
        alert("Please enter a title and select a member.");
        return;
    }

    updateTask(taskId, {
        title: title,
        description: descriptionInput.value.trim(),
        assignee: assigneeInput.value,
        status: statusInput.value,
        priority: document.getElementById("priority-select").value
    });

    alert("Task updated successfully!");

    window.location.href = "tasks.html";
});

// Initialize
populateMembers();

if (taskId) {
    loadTaskDetails();
} else {
    alert("No task selected.");
    window.location.href = "tasks.html";
}

// Delete task functionality

const deleteButton = document.getElementById("delete-task-button");

deleteButton.addEventListener("click", function() {

    const task = findTask();

    if (!task) {
        alert("Task not found!");
        return;
    }

    const confirmDelete = confirm(
        `Are you sure you want to delete "${task.title}"?`
    );

    if (confirmDelete) {

        // Delete task using existing helper function
        deleteTask(taskId);

        alert("Task deleted successfully!");

        // Return to All Tasks page
        window.location.href = "tasks.html";
    }

});