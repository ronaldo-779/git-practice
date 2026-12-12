
const COMMENTS_STORAGE_KEY = "taskComments";

// Get all comments from localStorage
function getTaskComments() {
    try {
        const savedComments = localStorage.getItem(COMMENTS_STORAGE_KEY);
        const comments = savedComments ? JSON.parse(savedComments) : [];

        return Array.isArray(comments) ? comments : [];

    } catch (error) {
        console.error("Error loading comments:", error);
        return [];
    }
}

// Save comments to localStorage
function saveTaskComments(comments) {
    try {
        localStorage.setItem(
            COMMENTS_STORAGE_KEY,
            JSON.stringify(comments)
        );

        return true;

    } catch (error) {
        console.error("Error saving comments:", error);
        return false;
    }
}

// Generate a unique comment ID
function generateCommentId() {
    if (window.crypto && window.crypto.randomUUID) {
        return window.crypto.randomUUID();
    }

    return Date.now().toString() + Math.random().toString(16).slice(2);
}

// Add a new comment
function addTaskComment(taskId, commentText) {

    const text = commentText.trim();

    if (!text) {
        alert("Please enter a comment.");
        return false;
    }

    // Check whether the task exists
    const taskExists = getTasks().some(task => task.id === taskId);

    if (!taskExists) {
        alert("Task not found.");
        return false;
    }

    const comments = getTaskComments();

    const newComment = {
        id: generateCommentId(),
        taskId: taskId,
        text: text,
        createdDate: new Date().toISOString(),
        memberName: "Team Member"
    };

    comments.push(newComment);

    if (!saveTaskComments(comments)) {
        alert("Unable to save comment. Please try again.");
        return false;
    }

    return true;
}

// Get comments belonging to a particular task
function getCommentsByTask(taskId) {

    return getTaskComments()
        .filter(comment => comment.taskId === taskId)
        .sort((a, b) => {
            return new Date(a.createdDate) - new Date(b.createdDate);
        });
}

// Edit an existing comment
function editTaskComment(commentId, newText) {

    const text = newText.trim();

    if (!text) {
        alert("Comment cannot be empty.");
        return false;
    }

    const comments = getTaskComments();

    const commentIndex = comments.findIndex(
        comment => comment.id === commentId
    );

    if (commentIndex === -1) {
        alert("Comment not found.");
        return false;
    }

    comments[commentIndex].text = text;

    if (!saveTaskComments(comments)) {
        alert("Unable to update comment.");
        return false;
    }

    return true;
}

// Delete an individual comment
function deleteTaskComment(commentId) {

    const comments = getTaskComments();

    const updatedComments = comments.filter(
        comment => comment.id !== commentId
    );

    if (updatedComments.length === comments.length) {
        alert("Comment not found.");
        return false;
    }

    if (!saveTaskComments(updatedComments)) {
        alert("Unable to delete comment.");
        return false;
    }

    return true;
}

// Delete all comments belonging to a deleted task
function deleteCommentsByTaskId(taskId) {

    const comments = getTaskComments();

    const updatedComments = comments.filter(
        comment => comment.taskId !== taskId
    );

    if (updatedComments.length === comments.length) {
        return true;
    }

    return saveTaskComments(updatedComments);
}

// Format comment date and time
function formatCommentDate(date) {

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Unknown date";
    }

    return parsedDate.toLocaleString();
}

// Display comments for an individual task
function renderTaskComments(taskId, taskRow) {

    const commentsSection = document.createElement("section");
    commentsSection.className = "task-comments";

    const heading = document.createElement("h4");
    heading.textContent = "Comments";

    const commentsList = document.createElement("div");
    commentsList.className = "comments-list";

    const comments = getCommentsByTask(taskId);

    // Display empty message if no comments exist
    if (comments.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "comments-empty";
        emptyMessage.textContent =
            "No comments yet. Be the first to comment!";

        commentsList.appendChild(emptyMessage);
    }

    // Display saved comments
    comments.forEach(comment => {

        const commentItem = document.createElement("div");
        commentItem.className = "comment-item";

        // Comment header
        const commentHeader = document.createElement("div");
        commentHeader.className = "comment-header";

        const author = document.createElement("strong");
        author.textContent = comment.memberName || "Team Member";

        const date = document.createElement("span");
        date.textContent = formatCommentDate(comment.createdDate);

        commentHeader.append(author, date);

        // Comment text
        const commentText = document.createElement("p");
        commentText.className = "comment-text";
        commentText.textContent = comment.text;

        // Comment actions
        const actions = document.createElement("div");
        actions.className = "comment-actions";

        // Edit button
        const editButton = document.createElement("button");

        editButton.type = "button";
        editButton.className = "comment-edit";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {

            const updatedText = prompt(
                "Edit your comment:",
                comment.text
            );

            if (updatedText === null) {
                return;
            }

            if (editTaskComment(comment.id, updatedText)) {

                alert("Comment updated successfully!");

                renderTaskComments(taskId, taskRow);
            }

        });

        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "comment-delete";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            const confirmation = confirm(
                "Are you sure you want to delete this comment?"
            );

            if (!confirmation) {
                return;
            }

            if (deleteTaskComment(comment.id)) {

                alert("Comment deleted successfully!");

                renderTaskComments(taskId, taskRow);
            }

        });

        actions.append(editButton, deleteButton);

        commentItem.append(
            commentHeader,
            commentText,
            actions
        );

        commentsList.appendChild(commentItem);
    });

    // Comment input form
    const commentForm = document.createElement("form");
    commentForm.className = "comment-form";

    const commentInput = document.createElement("textarea");

    commentInput.placeholder = "Write a comment...";
    commentInput.rows = 2;
    commentInput.maxLength = 2000;
    commentInput.required = true;

    commentInput.setAttribute(
        "aria-label",
        "Write a comment"
    );

    const addButton = document.createElement("button");

    addButton.type = "submit";
    addButton.textContent = "Add Comment";

    commentForm.append(commentInput, addButton);

    // Add comment form submission
    commentForm.addEventListener("submit", event => {

        event.preventDefault();

        if (addTaskComment(taskId, commentInput.value)) {

            alert("Comment added successfully!");

            renderTaskComments(taskId, taskRow);
        }

    });

    commentsSection.append(
        heading,
        commentsList,
        commentForm
    );

    // Replace existing comments section
    const existingSection = taskRow.querySelector(".task-comments");

    if (existingSection) {

        existingSection.replaceWith(commentsSection);

    } else {

        taskRow.appendChild(commentsSection);
    }
}
