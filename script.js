let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filtered = tasks) {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    filtered.forEach((task, index) => {
        let li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <div class="actions">
                <i class="fa fa-check" onclick="toggleTask(${index})"></i>
                <i class="fa fa-trash" onclick="deleteTask(${index})"></i>
            </div>
        `;

        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") return;

    tasks.push({ text, completed: false });
    input.value = "";

    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function searchTask() {
    let value = document.getElementById("search").value.toLowerCase();
    let filtered = tasks.filter(task => task.text.toLowerCase().includes(value));
    renderTasks(filtered);
}

// Load tasks on start
renderTasks();