const taskInput = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");



let tasks = JSON.parse(localStorage.getItem("my-tasks")) || [];

const renderTasks = () => {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML= `<span>${task}</span> <button class="edit-btn" data-index="${index}">✎ </button> <button class="delete-btn" data-index="${index}">×</button>`
        taskList.appendChild(li);
    });
    const deleteBtns = document.querySelectorAll(".delete-btn");

    deleteBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const index = parseInt(btn.dataset.index);
            tasks.splice(index,1);

            localStorage.setItem("my-tasks", JSON.stringify(tasks));

            renderTasks();
        });
    });
    const editBtns = document.querySelectorAll(".edit-btn");

    editBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index);
        const newTaskText = window.prompt("Edit your task:", tasks[index]);

        // If user clicked Cancel (null) OR left it blank (""), stop right here
        if (newTaskText === null || newTaskText.trim() === "") {
            return;
        }

        // Only runs if newTaskText has valid text
        tasks[index] = newTaskText.trim();
        localStorage.setItem("my-tasks", JSON.stringify(tasks));
        renderTasks();
    });
});
}

addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    tasks.push(taskText);

    localStorage.setItem("my-tasks", JSON.stringify(tasks));

    taskInput.value = "";

    renderTasks();

});


renderTasks();







