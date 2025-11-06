import React from 'react'
import Todocard from './Todocard'

function Todolist(props) {
  const {Todos} = props
  return (
    <ul className='main'>
      {Todos.map((todo,todoindex)=>{
        return(
              <Todocard {...props} key={todoindex} index={todoindex}>
                <p>{todo}</p>
              </Todocard>
        )

      })}
    </ul>
  )
}

export default Todolist
