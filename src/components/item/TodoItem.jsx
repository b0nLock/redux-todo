import React from 'react'
import styles from './TodoItem.module.css'
import { removeTodo, toggleTodoComplete } from '../../store/todoSlice'
import { useDispatch } from 'react-redux'

const TodoItem = ({completed, text, id}) => {
  const dispatch = useDispatch()
  return (
    <li className={styles.card} key={id}>
        <div style={{display: 'flex', gap: '10px'}}>
            <input type="checkbox" checked={completed} 
                onChange={() => dispatch(toggleTodoComplete({id}))} />
            <span>{text}</span>
        </div>
        <button className={styles.delete} onClick={() => dispatch(removeTodo({id}))}>&times;</button>
    </li>
  )
}

export default TodoItem