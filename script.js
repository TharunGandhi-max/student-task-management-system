
// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const tasksContainer = document.getElementById("tasksContainer");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

// Load saved tasks from browser
let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];
} catch (error) {
    tasks = [];
}

// Save tasks
function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    tasksContainer.innerHTML = "";

    if (tasks.length === 0) {
        tasksContainer.innerHTML =
            '<p class="empty-message">No tasks added yet.</p>';
    }

    tasks.forEach(function(task) {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";

        const heading = document.createElement("h3");
        heading.textContent = task.name;

        const dateText = document.createElement("p");
        dateText.textContent = "Due Date: " + task.date;

        const priorityText = document.createElement("p");
        priorityText.textContent = "Priority: " + task.priority;

        taskInfo.appendChild(heading);
        taskInfo.appendChild(dateText);
        taskInfo.appendChild(priorityText);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent =
            task.completed ? "Completed" : "Complete";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);

        taskItem.appendChild(taskInfo);
        taskItem.appendChild(actions);

        tasksContainer.appendChild(taskItem);
    });

    // Update task summary
    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    completedTasks.textContent = completed;
    pendingTasks.textContent = tasks.length - completed;
}

// Add new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();
    const selectedDate = dueDate.value;

    if (!taskName || !selectedDate) {
        alert("Please enter a task and due date.");
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        date: selectedDate,
        priority: priority.value,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskForm.reset();
});

// Show saved tasks when page opens
displayTasks();
