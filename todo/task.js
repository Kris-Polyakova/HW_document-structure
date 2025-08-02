const form = document.getElementById('tasks__form')
const taskInput = document.getElementById('task__input');
const addButton = document.getElementById('tasks__add');
const tasksList = document.getElementById('tasks__list');


form.addEventListener('submit', event => {
    event.preventDefault();
    if (taskInput.value) {
        const task = document.createElement('div');
        const taskTitle = document.createElement('div');

        task.classList.add('task');
        taskTitle.classList.add('task__title');
        taskTitle.textContent = taskInput.value;

        task.appendChild(taskTitle);
        taskTitle.insertAdjacentHTML('afterend', '<a href="#" class="task__remove">&times;</a>');
        tasksList.appendChild(task);

        form.reset();
    }
});

tasksList.addEventListener('click', (event) => {
    if (event.target.classList.contains('task__remove')){
        event.target.parentElement.remove();
    }
  });
