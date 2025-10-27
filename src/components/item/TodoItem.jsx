import React from 'react'
import styles from './TodoItem.module.css'
import { deleteTodo, toggleStatus } from '../../store/todoSlice'
import { useDispatch } from 'react-redux'

const TodoItem = ({completed, title, id}) => {
  const dispatch = useDispatch()
  return (
    <li className={styles.card} key={id}>
        <div style={{display: 'flex', gap: '10px'}}>
            <input type="checkbox" checked={completed} 
                onChange={() => dispatch(toggleStatus(id))} />
            <span>{title}</span>
        </div>
        <button className={styles.delete} onClick={() => dispatch(deleteTodo(id))}>&times;</button>
    </li>
  )
}

export default TodoItem