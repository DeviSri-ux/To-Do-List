let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {

    let total = tasks.length;

    let completed = tasks.filter(task => task.completed).length;

    let pending = total - completed;

    document.getElementById("total").innerText = total;
    document.getElementById("completed").innerText = completed;
    document.getElementById("pending").innerText = pending;
}

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let priority = document.getElementById("priority").value;

    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskText,
        priority: priority,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    displayTasks("all");
}

function toggleComplete(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    displayTasks("all");
}

function editTask(index) {

    let newTask = prompt("Edit Task", tasks[index].text);

    if (newTask && newTask.trim() !== "") {

        tasks[index].text = newTask.trim();

        saveTasks();
        displayTasks("all");
    }
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    displayTasks("all");
}

function displayTasks(filter) {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let task = tasks[i];

        if (filter === "active" && task.completed) {
            continue;
        }

        if (filter === "completed" && !task.completed) {
            continue;
        }

        let li = document.createElement("li");

        li.innerHTML = `
            <span onclick="toggleComplete(${i})"
            style="cursor:pointer;
            ${task.completed ? 'text-decoration:line-through;color:red;' : ''}">
            ${task.text}
            (${task.priority})
            </span>

            <button onclick="editTask(${i})">Edit</button>

            <button onclick="deleteTask(${i})">Delete</button>
        `;

        taskList.appendChild(li);
    }

    updateStats();
}

function showTasks(filter) {
    displayTasks(filter);
}

displayTasks("all");