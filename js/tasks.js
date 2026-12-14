
/* =========================================
   TASK MANAGEMENT MODULE
========================================= */

const TASKS_STORAGE_KEY = "teamTaskManager.tasks";

/* =========================================
   1. GET ALL TASKS
========================================= */

function getTasks() {
    try {
        const data = localStorage.getItem(TASKS_STORAGE_KEY);

        return data ? JSON.parse(data) : [];

    } catch (error) {
        console.error("Could not read saved tasks:", error);
        return [];
    }
}

/* =========================================
   2. SAVE TASKS
========================================= */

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

/* =========================================
   3. GENERATE TASK ID
========================================= */

function generateTaskId() {
    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {
        return crypto.randomUUID();
    }

    return String(Date.now());
}

/* =========================================
   4. CREATE TASK
========================================= */

function createTask(task) {
    const tasks = getTasks();

    const newTask = {
        id: generateTaskId(),

        title: task.title,
        description: task.description || "",
        assignee: task.assignee || "Unassigned",
        status: task.status || "Pending",

        // Store the selected category ID
        categoryId: task.categoryId || "",

        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    return saveTasks(tasks);
}

/* =========================================
   5. UPDATE TASK
========================================= */

function updateTask(id, updates) {
    const tasks = getTasks();

    const taskExists = tasks.some(task => task.id === id);

    if (!taskExists) {
        return false;
    }

    const updatedTasks = tasks.map(task =>
        task.id === id
            ? { ...task, ...updates }
            : task
    );

    return saveTasks(updatedTasks);
}

/* =========================================
   6. DELETE TASK
========================================= */

function deleteTask(id) {
    const tasks = getTasks();

    const updatedTasks = tasks.filter(
        task => task.id !== id
    );

    return saveTasks(updatedTasks);
}
