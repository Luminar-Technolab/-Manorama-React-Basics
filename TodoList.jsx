import React, { useState } from 'react'

function TodoList() {

    const [todos,setTodos] = useState([
        {id:1,task:"Demo 1"},
        {id:2,task:"Demo 2"},
        {id:3,task:"Demo 3"}
    ])

    const [task,setTask] = useState("")

    const addTodo = ()=>{
        const newTodo = {
            id:Date.now(),
            task:task
        }
        setTodos(prev=>[...prev,newTodo])
        setTask("")
    }
    
    const deleteTodo = (id)=>{
        setTodos(prev=>prev.filter(todo=>todo.id!=id))
    }

  return (
    <div className='container'>
        <h1>Todo Application</h1>
        <div className="d-flex m-5">
            <input value={task} onChange={e=>setTask(e.target.value)} type="text" placeholder='Enter task' className="form-control w-50" />
            <button onClick={addTodo} className="btn btn-primary ms-5">Add</button>
        </div>
        <h1 className="my-5">All ToDos</h1>
        {
            todos?.map(todo=>(
                <div key={todo?.id} className="d-flex p-1">
                    <span>{todo.task}</span>
                    <button onClick={()=>deleteTodo(todo.id)} className="btn btn-danger ms-5">Delete</button>
                </div>
            ))
        }
    </div>
  )
}

export default TodoList