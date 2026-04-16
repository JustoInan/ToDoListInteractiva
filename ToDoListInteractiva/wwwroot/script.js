const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }
});
const taskList = document.getElementById("taskList");
const counter = document.getElementById("taskCounter");
const clearBtn = document.getElementById("clearCompleted");
clearBtn.addEventListener("click", clearCompleted);
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addBtn.addEventListener("click", addTask);

function addTask() {

    let text = input.value.trim();

    if (text === "") return;

    let task = {
        text: text,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    renderTasks();

    input.focus();
}

function renderTasks() {

    taskList.innerHTML = "";

    let pending = 0;

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {

            task.completed = !task.completed;
            renderTasks();

        });

        let span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        } else {
            pending++;
        }

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    counter.textContent = "Tareas pendientes: " + pending;

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearCompleted() {

    tasks = tasks.filter(task => !task.completed);

    renderTasks();

}

renderTasks();