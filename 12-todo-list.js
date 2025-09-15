const todolist = [{
  name: 'make dinner',
  dueDate:'2022-12-22'
},{
  name : 'wash dishes',
  dueDate : '2022-12-22'}];

renderTodoList();
function renderTodoList() {

    let todolisthtml = '';  
    
    
    todolist.forEach((todoObject, index) => { 
      const { name, dueDate} = todoObject;            
      const html =`
       <div>${name}</div>
       <div>${dueDate}</div>
      <button class = "delete-todo-button  js-delete-todo-button">Delete</button>
      `;
      todolisthtml += html;
    });

    /*
    for(let i = 0; i< todolist.length; i++){                                //Generated the Html using js
      const todoObject = todolist[i]; 
      //const name = todoObject.name;
      //const dueDate = todoObject.dueDate;  
      const { name, dueDate} = todoObject;            
      const html =`
       <div>${name}</div>
       <div>${dueDate}</div>
      <button onclick = "
          todolist.splice(${i}, 1);
          renderTodoList();
      "class = "delete-todo-button">Delete</button>
      `;
      todolisthtml += html;
    }
    */

    document.querySelector('.js-todo-list')
      .innerHTML = todolisthtml;

    document.querySelectorAll('.js-delete-todo-button')
     .forEach((deleteButton, index) => {
      deleteButton.addEventListener('click', () => {
        todolist.splice(index, 1);
          renderTodoList();
      })
     });
}
document.querySelector('.js-add-todo-button')
  .addEventListener('click', () => {
    addTodo();
  });

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;

  const dateInputElement = document.querySelector('.js-due-date-input');
  const dueDate = dateInputElement.value;

  //console.log(name);

  todolist.push({
    //name:name,
    //dueDate: dueDate,
  name,
  dueDate});

  

  inputElement.value = '';
  renderTodoList();
}