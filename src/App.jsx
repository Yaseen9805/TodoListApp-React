import Todoinput from "./components/Todoinput"
import Todolist from "./components/Todolist"
import "./index.css"
import { useState,useEffect} from "react"

function App() {
  const [Todos, setTodos] = useState([])
  const [todoValue, settodoValue] = useState('')
  
  function persistData(newlist){
    localStorage.setItem('Todos',JSON.stringify({Todos:newlist}))
  }
  function handleAddTodos(newTodo){
    const newTodolist=[...Todos,newTodo]
    persistData(newTodolist)
    setTodos(newTodolist)
  }

  function handleDeleteTodos(index){
    const newTodolist=Todos.filter((todo,todoindex)=>{
      return todoindex!== index;
    })
    persistData(newTodolist)
    setTodos(newTodolist)
  }
  function handleeditTodo(index){
    const valuetobeedited=Todos[index];
    settodoValue(valuetobeedited);
    handleDeleteTodos(index);
  }

  useEffect(() => {
     if(!localStorage){
      return
     }
     let localTodos=localStorage.getItem('Todos')
     if(!localTodos){
      return
     }
     localTodos=JSON.parse(localTodos).Todos
     setTodos(localTodos)
   },[])
  
  return (
    <>
      <Todoinput todoValue={todoValue} settodoValue={settodoValue}  handleAddTodos={handleAddTodos} />
      <Todolist handleeditTodo={handleeditTodo} handleDeleteTodos={handleDeleteTodos} Todos={Todos}/>
    </>
  )
}

export default App
