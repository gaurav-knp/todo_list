import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showfin, setshowfin] = useState(false)
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let odos = JSON.parse(localStorage.getItem("todos")) 
      settodos(odos) 
    }
  }, [])
  
  const saveData =()=>{
    localStorage.setItem("todos",JSON.stringify(todos));
  };

  const showFinished = ()=>{
    setshowfin(!showfin)
  }

  const saveHandler = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    saveData();
  }

  const textHandler = (e) => {
    settodo(e.target.value)
  }

  const editHandler = (e,id) => {
    let t = todos.find((item)=>{
      if(item.id === id){
        return item;
      }
    })
    settodo(t.todo)
    let newTodos = todos.filter((item)=>{
      if(item.id !== id){
        return item;
      }
    })
    settodos(newTodos);
    saveData();
  }

  const deleteHandler = (e,id) => {
    let newTodos = todos.filter((item)=>{
      if(item.id !== id){
        return item;
      }
    })
    settodos(newTodos)
    saveData();
  }

  const checkHandler =(e)=>{
      let id = e.target.name;
      let index = todos.findIndex(item=>{
        return item.id === id;
      })
      const newTodos = [...todos]
      newTodos[index].isCompleted = !newTodos[index].isCompleted
      settodos(newTodos)
      saveData();
    }

  return (
    <div>
      <Navbar />
      <div className='md:w-3/4 w-full bg-slate-300 m-auto p-6 h-screen'>
      <h1 className='text-center font-bold text-2xl my-3'>Add a Todo</h1>
        <div className='flex gap-5 justify-center'>
          <input type="text" name='task' value={todo} className='bg-white w-1/2 rounded' onChange={textHandler} />
          <button className='bg-purple-700 text-white px-3 py-1 rounded cursor-pointer' disabled={todo.length<3} onClick={saveHandler}>Save</button>
        </div>
        <div className='my-3 p-4 w-1/2 mx-auto'>
        <input type="checkbox" onChange={showFinished} checked={showfin}/>
        <label htmlFor="show" className='mx-3'>Show Finished</label>
          <h2 className='font-bold text-lg'>Your Tasks</h2>
          {
            todos.map((item) => {
              return (showfin || !item.isCompleted)&&<div className='flex justify-between my-4' key={item.id}>
                  <div className='flex gap-5 items-center'>
                    <input type="checkbox" name={item.id} onClick={checkHandler} />
                    <div className={item.isCompleted?"line-through" : ""}>{item.todo}</div>
                  </div>
                  <div className='flex gap-4'>
                    <button className='bg-purple-700 text-white px-3 py-1 rounded cursor-pointer' onClick={(e)=>{editHandler(e,item.id)}}>Edit</button>
                    <button className='bg-purple-700 text-white px-3 py-1 rounded cursor-pointer' onClick={(e)=>{deleteHandler(e,item.id)}}>Delete</button>
                  </div>
                </div>
              })
          }
        </div>
      </div>
    </div>
  )
}

export default App
