// Member 1: dashboard summary and recent task display.
document.addEventListener("DOMContentLoaded", () => {
  if (typeof getTasks !== "function") return;
  const tasks = getTasks();

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setText("total-count", tasks.length);
  setText("pending-count", tasks.filter(t => t.status === "Pending").length);
  setText("progress-count", tasks.filter(t => t.status === "In Progress").length);
  setText("completed-count", tasks.filter(t => t.status === "Completed").length);

  showPriorityCounts(tasks);

  const recent = document.getElementById("recent-tasks");
  if (!recent) return;
  if (!tasks.length) return;

  recent.innerHTML = "";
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
    row.append(details, status);
    recent.append(row);
  });
});