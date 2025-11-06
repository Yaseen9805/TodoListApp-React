import { useState } from "react"

useState
function Todoinput(props) {
  const {handleAddTodos,todoValue,settodoValue}= props

  return (
    <>
      <input value={todoValue}  onChange={(e)=>{
        settodoValue(e.target.value)
        
      }}placeholder='Enter Todo...'/>
      <button onClick={()=>{
        handleAddTodos(todoValue)
        settodoValue("");
      }}>Add</button>
    </>
  )
}

export default Todoinput
