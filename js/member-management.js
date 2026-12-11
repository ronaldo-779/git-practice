
const memberList = document.getElementById("member-list");
const memberSelect = document.getElementById("assigned-member");
const assignForm = document.getElementById("assign-task-form");

// Check whether task belongs to member
function isAssignedTo(task, member) {
    return task.assignee === member.id ||
           task.assignee === member.name;
}

// Display all members
function displayMembers() {

    const tasks = getTasks();

    memberList.innerHTML = "";

    TEAM_MEMBERS.forEach(member => {

        const memberTasks = tasks.filter(task =>
            isAssignedTo(task, member)
        );

        const completed = memberTasks.filter(
            task => task.status === "Completed"
        ).length;

        const card = document.createElement("article");
        card.className = "stat-card";

        const name = document.createElement("h3");
        name.textContent = member.name;

        const role = document.createElement("p");
        role.textContent = member.role;

        const total = document.createElement("p");
        total.textContent =
            "Total Tasks: " + memberTasks.length;

        const completedCount = document.createElement("p");
        completedCount.textContent =
            "Completed: " + completed;

        const link = document.createElement("a");

        link.href =
            "member-details.html?id=" +
            encodeURIComponent(member.id);

        link.className = "button";
        link.textContent = "View Tasks";

        card.append(
            name,
            role,
            total,
            completedCount,
            link
        );

        memberList.appendChild(card);

    });
}


// Populate member dropdown
function loadMembers() {

    TEAM_MEMBERS.forEach(member => {

        const option = document.createElement("option");

        option.value = member.id;
        option.textContent = member.name;

        memberSelect.appendChild(option);

    });

}


// Assign new task
assignForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title =
        document.getElementById("task-title").value.trim();

    const description =
        document.getElementById("task-description").value.trim();

    const assignee = memberSelect.value;

    if (!title || !assignee) {
        alert("Please enter task title and select a member.");
        return;
    }

    createTask({
        title: title,
        description: description,
        assignee: assignee,
        status: "Pending"
    });

    assignForm.reset();

    displayMembers();

    alert("Task assigned successfully!");

});


// Refresh when task data changes in another tab
window.addEventListener("storage", function(event) {

    if (event.key === TASKS_STORAGE_KEY) {
        displayMembers();
    }

});


// Initialize
loadMembers();
displayMembers();
