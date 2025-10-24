import React from 'react'
import styles from './TodoItem.module.css'

const TodoItem = ({id, text, completed, toggleTodoComplete, removeTodo}) => {
  return (
    <li className={styles.card} key={id}>
        <div style={{display: 'flex', gap: '10px'}}>
            <input type="checkbox" checked={completed} 
                onChange={() => toggleTodoComplete(id)} />
            <span>{text}</span>
        </div>
        <button className={styles.delete} onClick={() => removeTodo(id)}>&times;</button>
    </li>
  )
}

export default TodoItem