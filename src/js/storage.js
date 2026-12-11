export const saveTasks = (items) => {
  try {
    const data = JSON.stringify(items);
    localStorage.setItem("tasks", data);
  } catch (error) {
    console.error("Saving error:", error);
  }
};

export const loadTasks = () => {
  try {
    const data = localStorage.getItem("tasks");
    const items = JSON.parse(data);

    return Array.isArray(items) ? items : null;
  } catch (error) {
    console.error("Loading error:", error);
    return null;
  }
};