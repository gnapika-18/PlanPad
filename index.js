const tasksContainer = document.getElementById("taskContainer");
const taskInput = document.getElementById("taskInput");
const categorySelect = document.getElementById("categorySelect");
const addBtn = document.getElementById("addBtn");

const filterButtons = {
  All: document.getElementById("allBtn"),
  Work: document.getElementById("workBtn"),
  Personal: document.getElementById("personalBtn"),
  Shopping: document.getElementById("shoppingBtn"),
};

let currentFilter = "All";

function createTask(title, category) {
  const taskDiv = document.createElement("div");
  taskDiv.className = "task";
  taskDiv.setAttribute("data-category", category);

  taskDiv.innerHTML = `
    <input type="radio" name="tasks"/>
    <label>${title}</label>
    <button>${category}</button>
  `;

  tasksContainer.appendChild(taskDiv);
}

addBtn.addEventListener("click", function (e) {
  e.preventDefault();

  const title = taskInput.value.trim();
  const category = categorySelect.value;

  if (title === "") return;

  createTask(title, category);
  taskInput.value = "";

  applyFilter(currentFilter);
});

function applyFilter(category) {
  currentFilter = category;
  const allTasks = document.querySelectorAll(".task");

  allTasks.forEach(task => {
    if (category === "All" || task.dataset.category === category) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}

Object.keys(filterButtons).forEach(key => {
  filterButtons[key].addEventListener("click", () => {
    applyFilter(key);
  });
});