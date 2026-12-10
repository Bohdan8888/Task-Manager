import { refs } from "./refs.js";

export const renderTasks = (items) => {
  const markup = items
    .map(
      (item) => `
<li class="task-item ${item.completed ? "completed" : ""}">
<input type="checkbox" class="task-checkbox " data-id="${item.id}"  ${item.completed ? "checked" : ""}>
<p class="task-title">${item.title}</p>
<button type="button" class="remove-task" data-id="${item.id}">Remove task</button>
</li>`,
    )
    .join("");
  refs.taskList.innerHTML = markup;
};
