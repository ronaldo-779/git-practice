
const taskForm = document.getElementById("task-form");
const allTasksContainer = document.getElementById("all-tasks");
const assigneeSelect = document.getElementById("task-assignee");

// Get member name using member ID
function getMemberName(assignee) {
    const member = TEAM_MEMBERS.find(
        item => item.id === assignee || item.name === assignee
    );

    return member ? member.name : assignee;
}

// Load team members into dropdown
function loadTaskMembers() {
    TEAM_MEMBERS.forEach(member => {
        const option = document.createElement("option");
        option.value = member.id;
        option.textContent = member.name;
        assigneeSelect.appendChild(option);
    });
}

// Display all tasks
function renderTasks() {
    const tasks = getTasks();

    allTasksContainer.innerHTML = "";

    if (tasks.length === 0) {
        allTasksContainer.innerHTML =
            '<p class="empty-state">No tasks available.</p>';
        return;
    }

    tasks.forEach(task => {
        const row = document.createElement("article");
        row.className = "task-row";

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent =
            getMemberName(task.assignee) +
            " · " +
            (task.description || "No description");

        info.append(title, description);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const status = document.createElement("span");
        status.className = "badge";
        status.textContent = task.status;

        const editButton = document.createElement("a");
        editButton.className = "button edit-button";
        editButton.href =
            "edit-task.html?id=" +
            encodeURIComponent(task.id);
        editButton.textContent = "Edit";

        actions.append(status, edit, remove);

        row.append(info, actions);

// Display comments belonging to this task
        renderTaskComments(task.id, row);

        list.appendChild(row);
    });
}

// Add new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("task-title")
        .value.trim();

    const description = document.getElementById("task-description")
        .value.trim();

    const assignee = assigneeSelect.value;

    const status = document.getElementById("task-status").value;

    if (!title || !assignee) {
        alert("Please enter a title and select a member.");
        return;
    }

    createTask({
        title,
        description,
        assignee,
        status
    });

    taskForm.reset();

    renderTasks();

    alert("Task added successfully!");
});

// Refresh when another tab changes tasks
window.addEventListener("storage", function(event) {
    if (event.key === TASKS_STORAGE_KEY) {
        renderTasks();
    }
});

// Initialize
loadTaskMembers();
renderTasks();
    