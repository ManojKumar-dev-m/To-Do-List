/* const todoList = []; // Array to store todo items

function addTodo() {
    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;

    todoList.push(name); // Add the new todo item to the list

    console.log(todoList); // Log the updated todo list to the console

    inputElement.value = ''; // Clear the input field after adding the todo
} */





const todoList = JSON.parse(localStorage.getItem('todoList')) || []; // Array to store todo items

renderTodoList();


function renderTodoList() {
    let todoListHTML = [];

    todoList.forEach((todoObject, index) => {
        /* const todoObject = todoList[i];
        /* const name = todoObject.name; */
        const { name, dueDate } = todoObject; // Destructure to get dueDate
        const html = `
        <article class="display">
            <div>${name}</div>
            <div>${dueDate}</div>
            <button class="delete-btn js-delete-btn">Delete</button>
        <article>`; // Create HTML for each todo item
        todoListHTML += html;
    })

    /* console.log(todoListHTML); */

    document.querySelector('.js-display')
        .innerHTML = todoListHTML;

    let deleteBtnElement = document.querySelectorAll('.js-delete-btn');
    deleteBtnElement.forEach((deletebtn, index) => {
        deletebtn.addEventListener('click', () => {
            todoList.splice(index, 1);
            renderTodoList();
            saveToStorage();
        })
    })        

}

let addButtonElement = document.querySelector('.js-add-btn');

addButtonElement.addEventListener('click', () => {
    addTodo();
});

function addTodo() {
    const inputElement = document.querySelector('.js-name-input');
    const dateElement = document.querySelector('.js-date-input');

    const name = inputElement.value;
    const dueDate = dateElement.value;

    todoList.push({
        name: name,
        dueDate: dueDate,
        name,
        dueDate   
    }); // Add the new todo item to the list

    /* console.log(todoList); */ // Log the updated todo list to the console

    inputElement.value = ''; // Clear the input field after adding the todo

    renderTodoList();

    saveToStorage();
}

function saveToStorage() {
    localStorage.setItem('todoList', JSON.stringify(todoList));
}



