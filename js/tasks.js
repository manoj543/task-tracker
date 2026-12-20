const STORAGE_KEY = "javascript-task-tracker.tasks";

/**
 * Read saved tasks from localStorage.
 * Invalid or missing data safely becomes an empty list.
 */
export function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch (error) {
    console.error("Could not load tasks:", error);
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/** Create a task object and add it to the list. */
export function addTask(tasks, title) {
  const cleanTitle = title.trim();
  if (!cleanTitle) return tasks;

  const newTask = {
    id: crypto.randomUUID(),
    title: cleanTitle,
    completed: false
  };

  const updatedTasks = [...tasks, newTask];
  saveTasks(updatedTasks);
  return updatedTasks;
}

/** Toggle a task's completed state by ID. */
export function toggleTask(tasks, taskId) {
  const updatedTasks = tasks.map(task =>
    task.id === taskId
      ? { ...task, completed: !task.completed }
      : task
  );

  saveTasks(updatedTasks);
  return updatedTasks;
}

/** Remove a task by ID. */
export function deleteTask(tasks, taskId) {
  const updatedTasks = tasks.filter(task => task.id !== taskId);
  saveTasks(updatedTasks);
  return updatedTasks;
}
