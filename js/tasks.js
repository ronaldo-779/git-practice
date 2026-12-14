const TASKS_STORAGE_KEY = "teamTaskManager.tasks";

// Get all tasks
function getTasks() {

    try {

        const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY);

        return savedTasks ? JSON.parse(savedTasks) : [];

    } catch (error) {

        console.error("Could not read saved tasks:", error);

        return [];
    }
}

// Save tasks
function saveTasks(tasks) {

    try {

        localStorage.setItem(
            TASKS_STORAGE_KEY,
            JSON.stringify(tasks)
        );

        return true;

    } catch (error) {

        console.error("Could not save tasks:", error);

        return false;
    }
}

// Create a new task
function createTask(task) {

    const tasks = getTasks();

    const newTask = {

        id: window.crypto && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now()),

        title: task.title,
        description: task.description || "",
        assignee: task.assignee || "Unassigned",
        status: task.status || "Pending",
        priority: task.priority || "Medium",
        createdAt: new Date().toISOString()

    };

    tasks.push(newTask);

    if (!saveTasks(tasks)) {
        return false;
    }

    return true;
}

// Update an existing task
function updateTask(id, updates) {

    const tasks = getTasks();

    const updatedTasks = tasks.map(task =>
        task.id === id
            ? { ...task, ...updates }
            : task
    );

    return saveTasks(updatedTasks);
}

// Delete task and its associated comments
function deleteTask(id) {

    const tasks = getTasks();

    const updatedTasks = tasks.filter(
        task => task.id !== id
    );

    if (updatedTasks.length === tasks.length) {
        return false;
    }

    // Save updated tasks
    if (!saveTasks(updatedTasks)) {
        return false;
    }

    // Remove all comments belonging to this task
    if (typeof deleteCommentsByTaskId === "function") {

        if (!deleteCommentsByTaskId(id)) {

            console.error(
                "Task deleted, but associated comments could not be removed."
            );

            return false;
        }
    }

    return true;
}
