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


// Id of the task currently being edited (null when none)
let editingTaskId = null;


// Normal (read-only) view of a task with Edit / Delete buttons
function buildTaskView(task) {

    const wrapper = document.createElement("div");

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


    // Edit / Delete buttons

    const actions = document.createElement("div");

    actions.className = "task-actions";


    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.className = "secondary";
    editButton.textContent = "Edit";

    editButton.addEventListener("click", function() {

        editingTaskId = task.id;

        displayMemberTasks();

    });


    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "danger";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {

        const confirmed = confirm(
            'Delete the task "' + task.title + '"?'
        );

        if (!confirmed) {
            return;
        }

        deleteTask(task.id);

        displayMemberTasks();

    });


    actions.append(editButton, deleteButton);

    wrapper.append(
        title,
        description,
        statusLabel,
        statusSelect,
        actions
    );

    return wrapper;

}


// Inline edit form for a task
function buildEditForm(task) {

    const form = document.createElement("form");

    form.className = "task-edit-form";


    function addField(labelText, control) {

        const field = document.createElement("div");

        field.className = "field";

        const label = document.createElement("label");

        label.textContent = labelText;

        field.append(label, control);

        form.appendChild(field);

    }


    const titleInput = document.createElement("input");

    titleInput.required = true;
    titleInput.maxLength = 80;
    titleInput.value = task.title;

    addField("Task title", titleInput);


    const descInput = document.createElement("textarea");

    descInput.value = task.description || "";

    addField("Description", descInput);


    const statusSelect = document.createElement("select");

    ["Pending", "In Progress", "Completed"].forEach(status => {

        const option = document.createElement("option");

        option.value = status;
        option.textContent = status;

        statusSelect.appendChild(option);

    });

    statusSelect.value = task.status || "Pending";

    addField("Status", statusSelect);


    const actions = document.createElement("div");

    actions.className = "form-actions";


    const saveButton = document.createElement("button");

    saveButton.type = "submit";
    saveButton.textContent = "Save";


    const cancelButton = document.createElement("button");

    cancelButton.type = "button";
    cancelButton.className = "secondary";
    cancelButton.textContent = "Cancel";

    cancelButton.addEventListener("click", function() {

        editingTaskId = null;

        displayMemberTasks();

    });


    actions.append(saveButton, cancelButton);

    form.appendChild(actions);


    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const newTitle = titleInput.value.trim();

        if (!newTitle) {
            return;
        }

        updateTask(task.id, {
            title: newTitle,
            description: descInput.value.trim(),
            status: statusSelect.value
        });

        editingTaskId = null;

        displayMemberTasks();

    });

    return form;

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

        if (task.id === editingTaskId) {

            card.appendChild(buildEditForm(task));

        } else {

            card.appendChild(buildTaskView(task));

        }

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