// Member 1: dashboard summary and recent task display.

const EMPTY_RECENT_MESSAGE =
  "No tasks yet. Add your first task from the Tasks page.";

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function renderDashboard() {
  const tasks = getTasks();

  setText("total-count", tasks.length);
  setText("pending-count", tasks.filter(t => t.status === "Pending").length);
  setText("progress-count", tasks.filter(t => t.status === "In Progress").length);
  setText("completed-count", tasks.filter(t => t.status === "Completed").length);

  showPriorityCounts(tasks);

  const recent = document.getElementById("recent-tasks");
  if (!recent) return;

  recent.innerHTML = "";

  if (!tasks.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = EMPTY_RECENT_MESSAGE;
    recent.append(empty);
    return;
  }

  tasks.slice(-5).reverse().forEach(task => {
    const row = document.createElement("article");
    row.className = "task-row";

    const details = document.createElement("div");
    const title = document.createElement("h3");
    const description = document.createElement("p");
    title.textContent = task.title;
    description.textContent = task.assignee || "Unassigned";
    details.append(title, description);

    const status = document.createElement("span");
    status.className = "badge";
    status.textContent = task.status;

    // Edit (opens the edit page) and Delete
    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editLink = document.createElement("a");
    editLink.className = "button secondary";
    editLink.textContent = "Edit";
    editLink.href =
      "pages/edit-task.html?id=" + encodeURIComponent(task.id) +
      "&from=index";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "danger";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      if (!confirm('Delete the task "' + task.title + '"?')) return;
      deleteTask(task.id);
      renderDashboard();
    });

    actions.append(editLink, deleteButton);

    row.append(details, status, actions);
    recent.append(row);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof getTasks !== "function") return;
  renderDashboard();
});