import React from 'react'
import '../../App.css'
import TodoItem from '../item/TodoItem'

const TodoList = ({todos, toggleTodoComplete, removeTodo}) => {
  return (
    <ul className='list'>
        {todos.map((todo) => (
          <TodoItem key={todo.id} {...todo} 
            toggleTodoComplete={toggleTodoComplete} removeTodo={removeTodo} />
        ))}
    </ul>
  )
}

export default TodoList