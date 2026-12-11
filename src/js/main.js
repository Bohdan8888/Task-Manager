import "../css/styles.css";
import { refs } from "./refs.js";
import { task } from "./tasks.js";
import { renderTasks } from "./render.js";
import { countRender } from "./render.js";
import { saveTasks, loadTasks } from "./storage.js";

let tasks = loadTasks() ?? [...task];

loadTasks()
refs.taskList.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-task");
  if (!button) return;

  const id = Number(button.dataset.id);

  tasks = tasks.filter((item) => item.id !== id);
  updateTasks()
});

refs.taskList.addEventListener("change", (event) => {
  const checkbox = event.target.closest(".task-checkbox");
  if (!checkbox) return;
  const id = Number(checkbox.dataset.id);
  const task = tasks.find((item) => item.id === id);
  if (!task) return;
  task.completed = checkbox.checked;
  updateTasks()
 
});

const handleSubmit = (event) => {
  event.preventDefault();
  const formData = new FormData(refs.form);
  const title = formData.get("task").trim();
  if (!title) return;
  const taskNew = {
    id: Date.now(),
    title,
    completed: false,
  };
  tasks.push(taskNew);
  refs.form.reset();
updateTasks()

};
refs.form.addEventListener("submit", handleSubmit);




let activeFilter = "all";
const updateTasks = () => {
  if (activeFilter === "all") {
    renderTasks(tasks);
  } else if (activeFilter === "active") {
    const filteredTasks = tasks.filter(item => item.completed === false);
    renderTasks(filteredTasks);
  } else if (activeFilter === "completed") {
    const filteredTasks = tasks.filter(item => item.completed === true);
    renderTasks(filteredTasks);
  }

countRender(tasks)
saveTasks(tasks)
};


refs.filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;

  const searchButton = refs.filters.querySelector(".active");

  searchButton?.classList.remove("active");
  button.classList.add("active");
 
  updateTasks();
  
});
updateTasks()
refs.clearCompleted.addEventListener("click",()=>{
  const filteredClear = tasks.filter((item)=> item.completed === false)
  tasks = filteredClear
  updateTasks()
})


