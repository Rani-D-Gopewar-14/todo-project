let rootEl = document.getElementById("root");
let userInEl = document.getElementById("userIn");
let msgEl = document.getElementById("msg");


function getDataFromLocalStorage()
{
    let storedData = localStorage.getItem("myTodo");

    if(storedData === null)
    {
        return [];
    }
    else
    {
        return JSON.parse(storedData);
    }

}

let todoList = getDataFromLocalStorage();





function onStatusChange(titleId,checkId)
{
    let myTitle = document.getElementById(titleId);
    let checkIdEl = document.getElementById(checkId);

   

    if( checkIdEl.checked === true)
    {
        myTitle.style.textDecoration = "line-through";

    }
    else
    {
        myTitle.style.textDecoration = "none";

    }

     //slicing

    let todoId = titleId.slice(5);

    for(each of todoList)
    {
        if(each.id == todoId)
        {
            if(each.isChecked === true )
            {
                each.isChecked = false;
            }
            else
            {
                each.isChecked = true;
            }
        }
    }
}


function onDeleteTodo(todoId)
{
    let myTodo = document.getElementById(todoId);

    rootEl.removeChild( myTodo );


     let todoIndex = parseInt(todoId.slice(4));

 

     let indexToDelete = -1;
    for (let i = 0; i < todoList.length; i++) {
        if (todoList[i].id === todoIndex) {
            indexToDelete = i;
            break; 
        }
    }

     if (indexToDelete !== -1) {
        todoList.splice(indexToDelete, 1);
    }

    
}




// function onDeleteTodo(todoId) {
//     // Remove the element from the DOM
//     let myTodo = document.getElementById(todoId);
//     rootEl.removeChild(myTodo);

//     // Extract the numerical ID from the todoId string (e.g., "todo1" -> 1)
//     let todoIndex = parseInt(todoId.slice(4));

//     // Find the index of the object with the matching ID
//     let indexToDelete = -1;
//     for (let i = 0; i < todoList.length; i++) {
//         if (todoList[i].id === todoIndex) {
//             indexToDelete = i;
//             break; // Stop the loop once the item is found
//         }
//     }

//     // Use splice() to remove the item from the array if its index was found
//     if (indexToDelete !== -1) {
//         todoList.splice(indexToDelete, 1);
//     }
// }



function createAndAppendTodod(todo)
{

    let checkboxId = "myCheckbox" + todo.id;
    let titleId = "title" + todo.id;
    let todoId = "todo" + todo.id;



    let listEl = document.createElement("li");
    listEl.classList.add("list-cont");
    listEl.id = todoId;
    rootEl.appendChild(listEl);

    let checkBoxEl = document.createElement("input");
    checkBoxEl.type = "checkbox";
    checkBoxEl.id = checkboxId;
     if(todo.isChecked === true)
    {
        checkBoxEl.checked = true;
    }
    checkBoxEl.onclick = function()
    {
        onStatusChange(titleId,checkboxId);
    }
    listEl.appendChild(checkBoxEl);

    let labelEl = document.createElement("label");
    labelEl.classList.add("label-cont");
    labelEl.htmlFor = checkboxId;
    listEl.appendChild(labelEl);

    let titleEl = document.createElement("h4");
    titleEl.textContent = todo.title;
    titleEl.id = titleId;
    if(todo.isChecked === true)
    {
        titleEl.style.textDecoration = "line-through";
    }
    labelEl.appendChild(titleEl);

    let deleteBtnEl = document.createElement("button");
    deleteBtnEl.classList.add("dlt-btn");
    deleteBtnEl.onclick = function()
    {
        onDeleteTodo(todoId);
    }
    labelEl.appendChild(deleteBtnEl);


    //<i class="fa-solid fa-trash fa-bounce"></i>

    let iconEl = document.createElement("i");
    iconEl.classList.add("fa-solid","fa-trash","fa-bounce");
    deleteBtnEl.appendChild(iconEl);
}

for(each of todoList)
{
    createAndAppendTodod(each);
}


function onAddTodo(){

    let userval = userInEl.value;
    let uniqueId = todoList.length + 1;

    let newTodo = {

        id : uniqueId,
        title : userval,
        isChecked : false

    }

    if( userval === "")
    {
        msgEl.textContent = "please provide valid task";
    }
    else
    {
         createAndAppendTodod( newTodo );
         msgEl.textContent = "";
         todoList.push( newTodo );
    }

    userInEl.value = "";

}

function onSaveTodo(){

    let stringTodo = JSON.stringify(todoList);
    localStorage.setItem("myTodo",stringTodo);
}












