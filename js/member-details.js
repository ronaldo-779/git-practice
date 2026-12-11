
const params = new URLSearchParams(window.location.search);

const memberId = params.get("id");

const member = TEAM_MEMBERS.find(
    item => item.id === memberId
);

const memberName = document.getElementById("member-name");

const taskList = document.getElementById("member-task-list");


// Check member task assignment
function belongsToMember(task) {

    return member &&
        (
            task.assignee === member.id ||
            task.assignee === member.name
        );

}


// Display tasks and summary
function displayMemberTasks() {

    if (!member) {

        memberName.textContent = "Member Not Found";

        taskList.innerHTML =
            '<p class="empty-state">Invalid member selected.</p>';

        return;

    }

    memberName.textContent = member.name;

    const tasks = getTasks().filter(belongsToMember);


    // Update counts

    document.getElementById("total-tasks").textContent =
        tasks.length;

    document.getElementById("pending-tasks").textContent =
        tasks.filter(task => task.status === "Pending").length;

    document.getElementById("progress-tasks").textContent =
        tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("completed-tasks").textContent =
        tasks.filter(task => task.status === "Completed").length;


    taskList.innerHTML = "";


    if (tasks.length === 0) {

        taskList.innerHTML =
            '<p class="empty-state">No tasks assigned to this member yet.</p>';

        return;

    }


    // Display individual tasks

    tasks.forEach(task => {

        const card = document.createElement("article");

        card.className = "task-item";


        const title = document.createElement("h3");

        title.textContent = task.title;


        const description = document.createElement("p");

        description.textContent =
            task.description || "No description provided.";


        const statusLabel = document.createElement("label");

        statusLabel.textContent = "Task Progress";


        const statusSelect = document.createElement("select");

        statusSelect.setAttribute(
            "aria-label",
            "Update progress for " + task.title
        );


        ["Pending", "In Progress", "Completed"].forEach(status => {

            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            statusSelect.appendChild(option);

        });


        statusSelect.value = task.status || "Pending";


        // Update task progress

        statusSelect.addEventListener("change", function() {

            updateTask(task.id, {
                status: statusSelect.value
            });

            displayMemberTasks();

        });


        card.append(
            title,
            description,
            statusLabel,
            statusSelect
        );


        taskList.appendChild(card);

    });

}


// Initial loading

displayMemberTasks();


// Refresh if another browser tab updates tasks

window.addEventListener("storage", function(event) {

    if (event.key === TASKS_STORAGE_KEY) {
        displayMemberTasks();
    }

});
