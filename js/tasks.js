const TASKS_STORAGE_KEY = "teamTaskManager.tasks";

// Get all tasks
function getTasks() {
    try {
        return JSON.parse(
            localStorage.getItem(TASKS_STORAGE_KEY)
        ) || [];
    } catch (error) {
        console.error("Could not read saved tasks:", error);
        return [];
    }
}

// Save tasks
function saveTasks(tasks) {
    localStorage.setItem(
        TASKS_STORAGE_KEY,
        JSON.stringify(tasks)
    );
}

// Create task
function createTask(task) {
    const tasks = getTasks();

    tasks.push({
        id: crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now()),

        title: task.title,
        description: task.description || "",
        assignee: task.assignee || "Unassigned",
        status: task.status || "Pending",
        priority: task.priority || "Medium",
        createdAt: new Date().toISOString()
    });

    saveTasks(tasks);
}

// Update task
function updateTask(id, updates) {
    const tasks = getTasks().map(task =>
        task.id === id
            ? { ...task, ...updates }
            : task
    );

    saveTasks(tasks);
}

// Delete task
function deleteTask(id) {
    const tasks = getTasks().filter(
        task => task.id !== id
    );

    saveTasks(tasks);
}