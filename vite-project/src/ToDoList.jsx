import { useState } from "react";

function ToDoList() {

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function HandleInput(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    setTasks(t=>[...t,newTask]);
    setNewTask("");
  }

  return (
  <div>
  <h1>To-Do-List</h1>

  <input type="text" placeholder="add your task" value={newTask} onChange={HandleInput} 
   />

  <button className="add" onClick={addTask}>ADD</button>

  <ol>
 {tasks.map((task,index) => (
  <li key={index}>
 <span className="text">{task}</span>
  </li>
  ))}
  </ol>
</div>
  );
}

export default ToDoList;