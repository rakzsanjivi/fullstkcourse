
document.addEventListener('DOMContentLoaded', function () {

    const todoInput = document.getElementById('todoinput');
    const todobtn = document.getElementById('todobtn');
    const todoList = document.getElementById('todolist');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    function rendertodos() {
        todoList.innerHTML = '';

        todos.forEach((todo, index) => {

            const listItem = document.createElement('li');

            listItem.className = 'list-group-item d-flex justify-content-between align-items-center';

            if (todo.completed) {
                listItem.classList.add('completed');
            }

            listItem.textContent = todo.text;

            const deletebtn = document.createElement('button');

            deletebtn.className = 'btn btn-danger btn-sm';
            deletebtn.textContent = 'Delete';

            deletebtn.addEventListener('click', (event) => {
                event.stopPropagation();
                deleteTodo(index);
            });

            listItem.appendChild(deletebtn);

            listItem.addEventListener('click', () => {
                toggleTodoComplete(index);
            });

            todoList.appendChild(listItem);

        });
    }

    function deleteTodo(index) {
        todos.splice(index, 1);
        saveTodos();
        rendertodos();
    }

    function toggleTodoComplete(index) {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        rendertodos();
    }

    function addtodo() {
        const tasktext = todoInput.value.trim();

        if (tasktext === '') return;

        todos.push({
            text: tasktext,
            completed: false
        });

        todoInput.value = '';

        saveTodos();
        rendertodos();
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    todobtn.addEventListener('click', addtodo);

    todoInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addtodo();
        }
    });

    rendertodos();

});
