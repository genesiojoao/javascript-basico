
// CRUD - CREATE READ UPDATE DELETE

const deleteTask = (index) => {
    let dbToDoList = readTask();
    dbToDoList.splice(index, 1);
    setLocalStorage(dbToDoList)
} 

const updateTask = (index, toDoList) => {
    let dbToDoList = readTask();
    dbToDoList[index] = toDoList;
    setLocalStorage(dbToDoList);
}

const readTask = () => JSON.parse(localStorage.getItem('dbToDoList')) ?? [];

const setLocalStorage = (dbtoDoList) => localStorage.setItem('dbToDoList', JSON.stringify(dbtoDoList)) 

const createTask = (toDoList) => {
    let dbToDoList = readTask();
    dbToDoList.push(toDoList);
    setLocalStorage(dbToDoList)
};


// variaveis gerais
const addTaskBtn = document.createElement('button')
addTaskBtn.classList.add('addTask');
addTaskBtn.id = 'addTask';
addTaskBtn.textContent = 'Add New Task';
const modal = document.querySelector('#modal');



// interacao com layout


const done = (index) => {
    let task = readTask()[index];
    
}

const fillFields = (task) => {
    document.querySelector('#task').value = task.task;
    document.querySelector('#dateTime').value = task.dateTime;
    document.querySelector('#task').dataset.index = task.index
}

const editTask = (index) =>{
    let task = readTask()[index];
    task.index = index;
    fillFields(task);
    openModal();
}


const editDeleteDone = (event) => {
    if (event.target.type == 'submit') {
        let [action, index] = event.target.id.split('-');
        
        switch (action) {
            case 'edit':
                editTask(index)
                break;
            
            case 'delete':
                let task = readTask()[index];
                let responsive = confirm(`Do tou really want to delete the task "${task.task}"`)
                if (responsive) {
                    deleteTask(index);
                    location.reload();
                }
                break;   
            }
        }
        else {
            let data = event.target.parentNode;
            data.classList.add('active') 
        }
};

const display = () => {
    let tasks = readTask();
    let taskList = document.querySelector('#taskList');


    tasks.map((task, index) => {
        taskList.innerHTML += `
            <tr align='center' id='mytr'>
                <td>${task.task}</td>
                <td>${task.dateTime}</td>
                <td>
                    <button class="edit" id="edit-${index}">Edit</button>
                    <button class="delete" id="delete-${index}">Delete</button>
                </td>
            </tr>    
        `
        
    });
    if(readTask().length == 0) {
        let main = document.querySelector('#main');
        let child = document.querySelector('#toDoList');
        main.removeChild(child);
        main.appendChild(addTaskBtn)
        addTaskBtn.addEventListener('click', openModal)
    } else {
        document.querySelector('#addAnotherTask').addEventListener('click', openModal)
    }
};

const validation = () => {
    let task = document.querySelector('#task').value;
    let dateTime = document.querySelector('#dateTime').value;
    let index = document.querySelector('#task').dataset.index;
    console.log(index)

    let toDoList = {
        task:task,
        dateTime:dateTime
    }

    if (!(task && dateTime)) {
        alert('Please, fill in the blanks')
    }
    else if (!(/^\d{2}\:\d{2}$/.test(dateTime))) {
        alert('Invalid date, fill it in like this: [17:00]!')
    }
    else if (index == 'new') {
        createTask(toDoList);
        closeModal()
        location.reload();
    }
    else {
        updateTask(index, toDoList);
        closeModal()
        location.reload()
    }
}

const clearFields = () => {
    let fields = document.querySelectorAll('input');
    fields.forEach(field => field.value = '')
};

const closeModal = () => {
        modal.classList.remove('activeModal');
        clearFields()
        location.reload();
}

const openModal = () => {
        addTaskBtn.classList.add('active');
        setTimeout(() => {
            addTaskBtn.style.display = 'none'; 
        },1000);
        modal.classList.add('activeModal')
};


display()

// eventos 
// addTaskBtn.addEventListener('click', openModal);
document.querySelector('#closeModal').addEventListener('click', closeModal);
document.querySelector('#form').addEventListener('submit', (event) => {
    event.preventDefault();
    validation();
});
document.querySelector('#taskList').addEventListener('click', editDeleteDone)

