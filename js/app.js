import { loadTasks, addTask, toggleTask, deleteTask } from "./tasks.js";
import { renderTasks } from "./ui.js";

// Select the HTML elements that the application needs.
const elements = {
  form: document.querySelector("#task-form"),
  input: document.querySelector("#task-input"),
  taskList: document.querySelector("#task-list"),
  emptyState: document.querySelector("#empty-state"),
  taskCount: document.querySelector("#task-count")
};

// Application state: the current list of tasks.
let tasks = loadTasks();

function updateScreen() {
  renderTasks(tasks, elements);
}

// Handle form submission to create a task.
elements.form.addEventListener("submit", event => {
  event.preventDefault();

  tasks = addTask(tasks, elements.input.value);
  elements.input.value = "";
  elements.input.focus();
  updateScreen();
});

// Use event delegation: one listener handles clicks/changes inside the list.
elements.taskList.addEventListener("change", event => {
  if (!event.target.matches(".complete-checkbox")) return;

  const taskId = event.target.closest(".task-item").dataset.taskId;
  tasks = toggleTask(tasks, taskId);
  updateScreen();
});

elements.taskList.addEventListener("click", event => {
  if (!event.target.matches(".delete-button")) return;

  const taskId = event.target.closest(".task-item").dataset.taskId;
  tasks = deleteTask(tasks, taskId);
  updateScreen();
});

// Initial render when the page loads.
updateScreen();
