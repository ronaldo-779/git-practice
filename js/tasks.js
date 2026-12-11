// Shared task data helpers. Member 2 and Member 3 can coordinate changes here.
const TASKS_STORAGE_KEY = "teamTaskManager.tasks";

function getTasks() {
  try {
    return JSON.parse(localStorage.getItem(TASKS_STORAGE_KEY)) || [];
  } catch (error) {
    console.error("Could not read saved tasks:", error);
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
}

function createTask(task) {
  const tasks = getTasks();
  tasks.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title: task.title,
    description: task.description || "",
    assignee: task.assignee || "Unassigned",
    status: task.status || "Pending",
    createdAt: new Date().toISOString()
  });
  saveTasks(tasks);
}

function updateTask(id, updates) {
  const tasks = getTasks().map(task => task.id === id ? { ...task, ...updates } : task);
  saveTasks(tasks);
}

function deleteTask(id) {
  saveTasks(getTasks().filter(task => task.id !== id));
}
