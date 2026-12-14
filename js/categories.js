
/* =========================================
   TASK CATEGORY MODULE
========================================= */

const CATEGORY_STORAGE_KEY = "categories";
const CATEGORY_TASKS_STORAGE_KEY = "teamTaskManager.tasks";

// Default categories
const DEFAULT_CATEGORIES = [
    {
        id: "cat-development",
        name: "Development",
        description: "Development related tasks"
    },
    {
        id: "cat-testing",
        name: "Testing",
        description: "Testing and quality assurance"
    },
    {
        id: "cat-design",
        name: "Design",
        description: "Design and user interface"
    },
    {
        id: "cat-documentation",
        name: "Documentation",
        description: "Documentation and writing"
    }
];

/* =========================================
   1. GET CATEGORIES
========================================= */

function getCategories() {
    try {
        const data = localStorage.getItem(CATEGORY_STORAGE_KEY);

        if (data === null) {
            return [];
        }

        const categories = JSON.parse(data);

        return Array.isArray(categories) ? categories : [];

    } catch (error) {
        console.error("Error loading categories:", error);
        return [];
    }
}

/* =========================================
   2. SAVE CATEGORIES
========================================= */

function saveCategories(categories) {
    try {
        localStorage.setItem(
            CATEGORY_STORAGE_KEY,
            JSON.stringify(categories)
        );

        return true;

    } catch (error) {
        console.error("Error saving categories:", error);
        return false;
    }
}

/* =========================================
   3. SEED DEFAULT CATEGORIES ONCE
========================================= */

function seedDefaultCategories() {
    // Only seed when the storage key does not exist.
    // This prevents deleted categories from returning.
    if (localStorage.getItem(CATEGORY_STORAGE_KEY) === null) {
        saveCategories(DEFAULT_CATEGORIES);
    }
}

/* =========================================
   4. GENERATE UNIQUE CATEGORY ID
========================================= */

function generateCategoryId() {
    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {
        return crypto.randomUUID();
    }

    return "cat-" + Date.now() + "-" +
        Math.floor(Math.random() * 10000);
}

/* =========================================
   5. ADD CATEGORY
========================================= */

function addCategory(name, description = "") {
    name = String(name || "").trim();
    description = String(description || "").trim();

    if (!name) {
        return {
            success: false,
            message: "Category name is required."
        };
    }

    const categories = getCategories();

    const duplicate = categories.some(category =>
        category.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
        return {
            success: false,
            message: "Category already exists."
        };
    }

    const newCategory = {
        id: generateCategoryId(),
        name: name,
        description: description
    };

    categories.push(newCategory);

    if (!saveCategories(categories)) {
        return {
            success: false,
            message: "Could not save the category."
        };
    }

    return {
        success: true,
        message: "Category added successfully."
    };
}

/* =========================================
   6. EDIT CATEGORY
========================================= */

function editCategory(id, name, description = "") {
    name = String(name || "").trim();
    description = String(description || "").trim();

    if (!name) {
        return {
            success: false,
            message: "Category name is required."
        };
    }

    const categories = getCategories();

    const category = categories.find(item => item.id === id);

    if (!category) {
        return {
            success: false,
            message: "Category not found."
        };
    }

    const duplicate = categories.some(item =>
        item.id !== id &&
        item.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
        return {
            success: false,
            message: "Another category already uses this name."
        };
    }

    category.name = name;
    category.description = description;

    if (!saveCategories(categories)) {
        return {
            success: false,
            message: "Could not update the category."
        };
    }

    return {
        success: true,
        message: "Category updated successfully."
    };
}

/* =========================================
   7. CHECK WHETHER CATEGORY IS IN USE
========================================= */

function isCategoryInUse(categoryId) {
    try {
        const data = localStorage.getItem(CATEGORY_TASKS_STORAGE_KEY);
        const tasks = data ? JSON.parse(data) : [];

        if (!Array.isArray(tasks)) {
            return true;
        }

        return tasks.some(task =>
            task.categoryId === categoryId
        );

    } catch (error) {
        console.error("Error checking task categories:", error);

        // Fail safely: do not delete if task data cannot be checked.
        return true;
    }
}

/* =========================================
   8. DELETE CATEGORY
========================================= */

function deleteCategory(id) {
    if (isCategoryInUse(id)) {
        return {
            success: false,
            message: "Cannot delete this category because tasks are using it."
        };
    }

    const categories = getCategories();

    const updatedCategories = categories.filter(
        category => category.id !== id
    );

    if (updatedCategories.length === categories.length) {
        return {
            success: false,
            message: "Category not found."
        };
    }

    if (!saveCategories(updatedCategories)) {
        return {
            success: false,
            message: "Could not delete the category."
        };
    }

    return {
        success: true,
        message: "Category deleted successfully."
    };
}

/* =========================================
   9. GET CATEGORY NAME USING ID
========================================= */

function getCategoryName(categoryId) {
    const category = getCategories().find(
        item => item.id === categoryId
    );

    return category ? category.name : "Uncategorized";
}

/* =========================================
   10. DISPLAY CATEGORIES
========================================= */

function displayCategories() {
    const categoryList = document.getElementById("category-list");

    // This function is also loaded on task pages.
    if (!categoryList) {
        return;
    }

    const categories = getCategories();

    categoryList.innerHTML = "";

    if (categories.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-state";
        emptyMessage.textContent = "No categories available.";

        categoryList.appendChild(emptyMessage);
        return;
    }

    categories.forEach(category => {
        const categoryItem = document.createElement("div");
        categoryItem.className = "category-item";

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = category.name;

        const description = document.createElement("p");
        description.textContent =
            category.description || "No description";

        details.append(heading, description);

        const actions = document.createElement("div");
        actions.className = "category-actions";

        // Edit button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "secondary";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            startEditingCategory(category);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "danger-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            const confirmDelete = confirm(
                `Are you sure you want to delete "${category.name}"?`
            );

            if (!confirmDelete) {
                return;
            }

            const result = deleteCategory(category.id);

            showMessage(
                result.message,
                result.success ? "success" : "error"
            );

            displayCategories();
        });

        actions.append(editButton, deleteButton);
        categoryItem.append(details, actions);
        categoryList.appendChild(categoryItem);
    });
}

/* =========================================
   11. SHOW SUCCESS / ERROR MESSAGE
========================================= */

function showMessage(message, type) {
    const messageElement =
        document.getElementById("category-message");

    if (!messageElement) {
        return;
    }

    messageElement.textContent = message;
    messageElement.className = "category-message " + type;
}

/* =========================================
   12. EDIT CATEGORY FORM
========================================= */

let editingCategoryId = null;

function startEditingCategory(category) {
    const nameInput = document.getElementById("category-name");
    const descriptionInput =
        document.getElementById("category-description");

    const submitButton = document.querySelector(
        '#category-form button[type="submit"]'
    );

    if (!nameInput || !descriptionInput || !submitButton) {
        return;
    }

    editingCategoryId = category.id;

    nameInput.value = category.name;
    descriptionInput.value = category.description || "";

    submitButton.textContent = "Update Category";

    nameInput.focus();
}

/* =========================================
   13. RESET CATEGORY FORM
========================================= */

function resetCategoryForm() {
    const form = document.getElementById("category-form");

    if (!form) {
        return;
    }

    editingCategoryId = null;
    form.reset();

    const submitButton = form.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) {
        submitButton.textContent = "Add Category";
    }
}

/* =========================================
   14. CATEGORY FORM EVENTS
========================================= */

const categoryForm = document.getElementById("category-form");

if (categoryForm) {
    categoryForm.addEventListener("submit", event => {
        event.preventDefault();

        const name =
            document.getElementById("category-name").value;

        const description =
            document.getElementById("category-description").value;

        let result;

        if (editingCategoryId) {
            result = editCategory(
                editingCategoryId,
                name,
                description
            );
        } else {
            result = addCategory(name, description);
        }

        showMessage(
            result.message,
            result.success ? "success" : "error"
        );

        if (result.success) {
            resetCategoryForm();
            displayCategories();
        }
    });

    categoryForm.addEventListener("reset", () => {
        editingCategoryId = null;

        const submitButton = categoryForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) {
            submitButton.textContent = "Add Category";
        }
    });
}

/* =========================================
   15. INITIALIZE CATEGORY MODULE
========================================= */

seedDefaultCategories();
displayCategories();
