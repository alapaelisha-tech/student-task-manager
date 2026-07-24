const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const themeBtn = document.getElementById("themeBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <button onclick="completeTask(${index})">
                    ✓
                </button>

                <button onclick="editTask(${index})">
                    ✏️
                </button>

                <button onclick="deleteTask(${index})">
                    🗑️
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

addTaskBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text==="") return;

    tasks.push({
        text:text,
        completed:false
    });

    saveTasks();

    renderTasks();

    taskInput.value="";

});

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

function completeTask(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    renderTasks();

}

function editTask(index){

    const newTask = prompt("Edit Task",tasks[index].text);

    if(newTask){

        tasks[index].text=newTask;

        saveTasks();

        renderTasks();

    }

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

});

renderTasks();