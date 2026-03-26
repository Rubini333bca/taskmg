// ES6 Class
class Task {
    constructor(name, description) {
        this.name = name;
        this.description = description;
    }
}

const API_URL = "http://localhost:5000/tasks";

const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

// Load Tasks
async function loadTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();

    taskList.innerHTML = "";

    tasks.forEach(({ _id, name, description }) => {  // Destructuring
        const li = document.createElement("li");
        li.innerHTML = `
            <b>${name}</b> - ${description}
            <button onclick="deleteTask('${_id}')">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

// Add Task
addBtn.addEventListener("click", async () => {
    const name = document.getElementById("taskName").value;
    const description = document.getElementById("taskDesc").value;

    const newTask = new Task(name, description);

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask)
    });

    loadTasks();
});

// Delete Task
window.deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    loadTasks();
};

// Initial Load
loadTasks();