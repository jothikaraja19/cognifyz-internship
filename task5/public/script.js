
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

const API_URL = "/api/tasks";

// GET - Fetch and display tasks
async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();

        taskList.innerHTML = "";

        tasks.forEach(task => {
            const li = document.createElement("li");

            if (task.completed) {
                li.classList.add("completed");
            }

            const title = document.createElement("span");
            title.className = "task-title";
            title.textContent = task.title;

            const actions = document.createElement("div");
            actions.className = "task-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.onclick = () => editTask(task.id, task.title);

            const completeButton = document.createElement("button");
            completeButton.textContent = task.completed ? "Undo" : "Done";
            completeButton.onclick = () => toggleTask(task);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.onclick = () => deleteTask(task.id);

            actions.append(editButton, completeButton, deleteButton);
            li.append(title, actions);
            taskList.appendChild(li);
        });

        totalTasks.textContent = `Total: ${tasks.length}`;

        const completed = tasks.filter(task => task.completed).length;
        completedTasks.textContent = `Completed: ${completed}`;

    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

// POST - Add a new task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        alert("Please enter a task!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message);
            return;
        }

        taskInput.value = "";
        loadTasks();

    } catch (error) {
        alert("Unable to add task.");
    }
});

// PUT - Edit task title
async function editTask(id, oldTitle) {
    const newTitle = prompt("Edit your task:", oldTitle);

    if (newTitle === null || !newTitle.trim()) return;

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: newTitle.trim() })
    });

    if (response.ok) {
        loadTasks();
    } else {
        alert("Unable to update task.");
    }
}

// PUT - Mark task as completed or undo
async function toggleTask(task) {
    const response = await fetch(`${API_URL}/${task.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            completed: !task.completed
        })
    });

    if (response.ok) {
        loadTasks();
    }
}

// DELETE - Remove task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        loadTasks();
    } else {
        alert("Unable to delete task.");
    }
}

// Load tasks when page opens
loadTasks();
