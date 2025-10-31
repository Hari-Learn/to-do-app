import React from "react";
import { useState } from "react";

const Todo = () => {

    const [tasks, setTasks] = useState([])
    const [newTask,setNewTask] = useState('')
    const [isEditing,setIsEditing] = useState(false)
    const [currentIndex,setCurrentIndex] = useState(null)

    const handleNewTask = (event) => {
            setNewTask(event.target.value)
        }
    

    const handleDelete = (idx) => {
        console.log('Gotcha :'+idx);
        setTasks(tasks.filter((item,index)=>(
            index!== idx
        )))
    }

    const handleMoveUp = (idx) => {
        console.log('MoveUp :'+idx);
        if(idx>0){
            const updatedTasks = [...tasks];
            [updatedTasks[idx], updatedTasks[idx - 1]] = 
                [updatedTasks[idx - 1], updatedTasks[idx]];
            setTasks(updatedTasks)
        }
    }

    const handleMoveDown = (idx) => {
        
        if(idx < (tasks.length-1)){
            const updatedTasks = [...tasks];
            [updatedTasks[idx + 1], updatedTasks[idx]] = 
                [updatedTasks[idx], updatedTasks[idx + 1]];
            setTasks(updatedTasks)
        }
    }
    const handleEdit = (idx) => {
        console.log('Edit :'+idx);
       
        setNewTask(tasks[idx])
        setIsEditing(true)
        setCurrentIndex(idx)
    }

    const addNewTask = () => {
        if(newTask.trim() === '') return;
        if(isEditing){
            const updatedTasks = [...tasks]
            updatedTasks[currentIndex] = newTask
            setTasks(updatedTasks)
            setIsEditing(false)
            setCurrentIndex(null)
        }
            else{
                setTasks([...tasks, newTask])
        }
        
        setNewTask('')
    }
    const [searchItem,setSearchItem] = useState('')
    const searchItemArray = tasks.filter(item => (item.includes(searchItem)))
    return(
        <>
        <div className="to-do-form">
            <h1>To Do App + React</h1> 
            <input type="text"
                placeholder="🔍 Search a task"
                onChange={(e)=>setSearchItem(e.target.value)}
                value={searchItem}
            />

            <input type="text"
                placeholder="➕ Create a task"
                onChange={handleNewTask}
                value={newTask}
            />
            <button 
            className="add-btn"
            onClick={addNewTask}>
               {isEditing ? 'Edit':'Add'} 
            </button>
        </div>
        <div className="to-do-list">
            <ol>
                {searchItemArray.map((item,idx) => (
                    <li key={idx}>
                        <span>{item}</span>
                        <div className="btn-group"> 
                            <button className="edit-btn" title="Edit" onClick={()=>handleEdit(idx)} >📝</button>
                            <button className="delete-btn" title="Delete" onClick={()=>handleDelete(idx)}>❌</button>
                            <button className="up-btn" title="MoveUp" onClick={()=>handleMoveUp(idx)}>👆</button>
                            <button className="down-btn" title="MoveDown" onClick={()=>handleMoveDown(idx)}>👇</button>
                          </div>  
                        
                        </li> 
                ))}
            </ol>
        </div>
        </>
    )
}

export default Todo