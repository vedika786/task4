let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks))
}

function renderTasks(taskArray = tasks){

let list = document.getElementById("taskList")
list.innerHTML = ""

taskArray.forEach((task,index)=>{

let li = document.createElement("li")

let checked = task.completed ? "checked" : ""

li.innerHTML = `
<input type="checkbox" ${checked} onchange="toggleTask(${index})">

<div class="task-info ${task.completed ? 'completed' : ''}">
<strong>${task.name}</strong><br>
${task.date} ${task.time}
</div>

<button class="delete" onclick="deleteTask(${index})">Delete</button>
`

list.appendChild(li)

})

}

function addTask(){

let name = document.getElementById("taskInput").value
let date = document.getElementById("taskDate").value
let time = document.getElementById("taskTime").value

if(name === "" || date === "" || time === ""){
alert("Please fill all fields")
return
}

tasks.push({
name:name,
date:date,
time:time,
completed:false
})

saveTasks()

document.getElementById("taskInput").value=""
document.getElementById("taskDate").value=""
document.getElementById("taskTime").value=""

renderTasks()

}

function toggleTask(index){

tasks[index].completed = !tasks[index].completed

saveTasks()

renderTasks()

}

function deleteTask(index){

let confirmDelete = confirm("Are you sure you want to delete this task?")

if(confirmDelete){

tasks.splice(index,1)

saveTasks()

renderTasks()

}

}

/* FILTER FUNCTIONS */

function showAll(){
renderTasks(tasks)
}

function showToday(){

let today = new Date().toISOString().split("T")[0]

let filtered = tasks.filter(task => task.date === today)

renderTasks(filtered)

}

function showYesterday(){

let yesterday = new Date()

yesterday.setDate(yesterday.getDate() - 1)

yesterday = yesterday.toISOString().split("T")[0]

let filtered = tasks.filter(task => task.date === yesterday)

renderTasks(filtered)

}

function showTomorrow(){

let tomorrow = new Date()

tomorrow.setDate(tomorrow.getDate() + 1)

tomorrow = tomorrow.toISOString().split("T")[0]

let filtered = tasks.filter(task => task.date === tomorrow)

renderTasks(filtered)

}

renderTasks()