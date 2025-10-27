import { useState } from 'react'
import './App.css'
import TodoList from './components/list/TodoList'
import { useDispatch } from 'react-redux'
import { addTodo } from './store/todoSlice'

function App() {

  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const addTask = () => {
    dispatch(addTodo({text}))
    setText('')
  }


  return (
    <div className='app'>
      <label>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button onClick={addTask}>Add Todo</button>
      </label>
      <TodoList />
    </div>
  )
}

export default App
