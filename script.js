const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {

    const text = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");
    li.className = "task";

    const span = document.createElement("span");
    span.textContent = `${text} (${date} ${time})`;

    const btnBox = document.createElement("div");
    btnBox.className = "buttons";

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.className = "complete";

    completeBtn.onclick = function () {
        li.classList.toggle("completed");
    };

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";

    editBtn.onclick = function () {

        const newTask = prompt("Edit Task", text);

        if (newTask !== null && newTask.trim() !== "") {
            span.textContent = `${newTask} (${date} ${time})`;
        }

    };

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function () {
        taskList.removeChild(li);
    };

    btnBox.appendChild(completeBtn);
    btnBox.appendChild(editBtn);
    btnBox.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnBox);

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

}