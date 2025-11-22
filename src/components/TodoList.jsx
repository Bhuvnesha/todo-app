import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos, onEdit, onDelete, onToggle }) {
  if (!todos || todos.length === 0) return <div>No todos yet.</div>

  return (
    <div className="list-group">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onEdit={() => onEdit(todo)}
          onDelete={() => onDelete(todo.id)}
          onToggle={() => onToggle(todo)}
        />
      ))}
    </div>
  )
}
