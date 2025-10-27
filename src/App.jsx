import { useEffect, useState } from 'react'
import './App.css'
import TodoList from './components/list/TodoList'
import { useDispatch, useSelector } from 'react-redux'
import { addNewTodo, fetchTodos } from './store/todoSlice'

function App() {

  const [text, setText] = useState('')
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchTodos())
  }, [dispatch])

  const addTask = () => {
    dispatch(addNewTodo(text))
    setText('')
  }

  const { status, error } = useSelector(state => state.todos)


  return (
    <div className='app'>
      <label>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button onClick={addTask}>Add Todo</button>
      </label>

      {status === 'loading' && <h2>Loading...</h2>}
      {error && <h2>Произошла ошибка: {error}</h2>}

      <TodoList />
    </div>
  )
}

export default App
