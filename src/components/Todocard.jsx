import React from 'react'

function Todocard(props) {
  const { children, handleDeleteTodos,handleeditTodo,index} = props
  return (
    <div>
      <li className='todoItem' >
        {children}
        <div className='actionsContainer'>
          <button onClick={()=>{
            handleeditTodo(index)
          }}>
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button onClick={()=>{
            handleDeleteTodos(index)
          }}>
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </li>
    </div>
  )
}

export default Todocard
