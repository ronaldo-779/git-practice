// Task Priority module
const PRIORITIES = ["High", "Medium", "Low"];
const DEFAULT_PRIORITY = "Medium";

// Older tasks have no priority, so treat them as Medium
function getPriority(task) {
    return PRIORITIES.includes(task.priority) ? task.priority : DEFAULT_PRIORITY;
}

function createPriorityBadge(task) {
    const priority = getPriority(task);
    const badge = document.createElement("span");
    badge.className = "badge priority-" + priority.toLowerCase();
    badge.textContent = priority;
    return badge;
}

// Apply the filter and sort dropdowns to a list of tasks
function applyPriorityView(tasks) {
    const filter = document.getElementById("priority-filter").value;
    const sort = document.getElementById("priority-sort").value;
    const result = tasks.filter(
        task => filter === "All" || getPriority(task) === filter
    );

    if (sort !== "none") {
        const direction = sort === "high" ? 1 : -1;
        result.sort((a, b) => direction *
            (PRIORITIES.indexOf(getPriority(a)) - PRIORITIES.indexOf(getPriority(b))));
    }
    return result;
}

// Dashboard counts
function showPriorityCounts(tasks) {
    PRIORITIES.forEach(priority => {
        const element = document.getElementById(priority.toLowerCase() + "-count");
        if (element) {
            element.textContent =
                tasks.filter(task => getPriority(task) === priority).length;
        }
    });
}