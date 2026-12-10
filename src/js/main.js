import "../css/styles.css";
import { refs } from "./refs.js";
import { task } from "./tasks.js";
import { renderTasks } from "./render.js";


renderTasks(task);
let tasks = [...task];
refs.taskList.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-task");
  if (!button) return;

  const id = Number(button.dataset.id);

  tasks = tasks.filter((item) => item.id !== id);
  renderTasks(tasks);
});

refs.taskList.addEventListener("change", (event) => {
  const checkbox = event.target.closest(".task-checkbox");
  if (!checkbox) return;
  const id = Number(checkbox.dataset.id);
  const task = tasks.find((item) => item.id === id);
  if (!task) return;
  task.completed = checkbox.checked;
  renderTasks(tasks);
});

const handleSubmit = (event) =>{
event.preventDefault();
const formData = new FormData(refs.form);
const title = formData.get("task").trim();
if(!title) return;
const taskNew = {
    id: Date.now(),
     title,
    completed: false,
}
tasks.push(taskNew)
refs.form.reset()
renderTasks(tasks)
};
refs.form.addEventListener("submit", handleSubmit);