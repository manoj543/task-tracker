/**
 * Render the current task array into the page.
 * DOM nodes are created with textContent so task text is not treated as HTML.
 */
export function renderTasks(tasks, elements) {
  const { taskList, emptyState, taskCount } = elements;
  taskList.replaceChildren();

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;
    item.dataset.taskId = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.className = "complete-checkbox";
    checkbox.setAttribute("aria-label", `Mark ${task.title} as complete`);

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

    item.append(checkbox, text, deleteButton);
    taskList.append(item);
  }

  emptyState.hidden = tasks.length > 0;
  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
}
