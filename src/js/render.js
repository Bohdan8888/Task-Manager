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
  refs.emptyMessage.hidden = items.length > 0;
};
 export  const countRender = (render) =>{

refs.totalCount.textContent = render.length
const filteredLengthActive = render
.filter((item)=> item.completed === false)
refs.activeCount.textContent = filteredLengthActive.length
const filteredLengthComplite = render.filter((item)=> item.completed === true)
refs.completedCount.textContent = filteredLengthComplite.length 


}
