
function changeTaskStatus(taskId, newStatus) {

    const validStatuses = [
        "Pending",
        "In Progress",
        "Completed"
    ];

    if (!validStatuses.includes(newStatus)) {
        return;
    }

    updateTask(taskId, {
        status: newStatus
    });

}

function removeTask(taskId) {

    const confirmed = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
        return;
    }

    deleteTask(taskId);

    if (typeof renderTasks === "function") {
        renderTasks();
    }

}
