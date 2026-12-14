
/* =========================================
   EDIT TASK MODULE
========================================= */

// Get task ID from URL
const params = new URLSearchParams(window.location.search);
const taskId = params.get("id");

// Form elements
const editForm = document.getElementById("edit-task-form");

const titleInput = document.getElementById("edit-title");
const descriptionInput = document.getElementById("edit-description");
const assigneeInput = document.getElementById("edit-assignee");
const statusInput = document.getElementById("edit-status");
const categoryInput = document.getElementById("edit-category");

/* =========================================
   1. POPULATE TEAM MEMBERS
========================================= */

function populateMembers() {
    TEAM_MEMBERS.forEach(member => {
        assigneeInput.add(
            new Option(member.name, member.id)
        );
    });
}

/* =========================================
   2. POPULATE CATEGORIES
========================================= */

function populateCategories() {
    categoryInput.innerHTML =
        '<option value="">Select category</option>';

    getCategories().forEach(category => {
        categoryInput.add(
            new Option(category.name, category.id)
        );
    });
}

/* =========================================
   3. FIND TASK
========================================= */

function findTask() {
    return getTasks().find(task =>
        task.id === taskId
    );
}

/* =========================================
   4. LOAD EXISTING TASK DETAILS
========================================= */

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
    const member = TEAM_MEMBERS.find(item =>
        item.id === task.assignee ||
        item.name === task.assignee
    );

    assigneeInput.value = member
        ? member.id
        : "";

    statusInput.value = task.status || "Pending";

    // Load the saved category
    categoryInput.value = task.categoryId || "";

    return true;
}

/* =========================================
   5. SAVE UPDATED TASK
========================================= */

editForm.addEventListener("submit", event => {
    event.preventDefault();

    const task = findTask();

    if (!task) {
        alert("Task no longer exists.");
        return;
    }

    const title = titleInput.value.trim();

    if (
        !title ||
        !assigneeInput.value ||
        !categoryInput.value
    ) {
        alert(
            "Please enter a title, select a member and choose a category."
        );

        return;
    }

    // Confirm that selected category still exists
    const categoryExists = getCategories().some(category =>
        category.id === categoryInput.value
    );

    if (!categoryExists) {
        alert("Selected category no longer exists. Please choose another.");

        populateCategories();

        return;
    }

    const saved = updateTask(taskId, {
        title: title,
        description: descriptionInput.value.trim(),
        assignee: assigneeInput.value,
        status: statusInput.value,
        categoryId: categoryInput.value
    });

    if (!saved) {
        alert("Could not update the task. Please try again.");
        return;
    }

    alert("Task updated successfully!");

    window.location.href = "tasks.html";
});

/* =========================================
   6. DELETE TASK
========================================= */

const deleteButton =
    document.getElementById("delete-task-button");

if (deleteButton) {
    deleteButton.addEventListener("click", () => {

        const task = findTask();

        if (!task) {
            alert("Task not found!");
            return;
        }

        const confirmDelete = confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (!confirmDelete) {
            return;
        }

        deleteTask(taskId);

        alert("Task deleted successfully!");

        window.location.href = "tasks.html";
    });
}

/* =========================================
   7. INITIALIZE EDIT TASK PAGE
========================================= */

populateMembers();
populateCategories();

if (taskId) {
    loadTaskDetails();
} else {
    alert("No task selected!");

    window.location.href = "tasks.html";
}
