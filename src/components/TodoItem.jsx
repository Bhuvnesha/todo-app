import React from 'react'

export default function TodoItem({ todo, onEdit, onDelete, onToggle }) {
  const titleStyle = todo.is_completed ? { textDecoration: 'line-through', color: '#888' } : {}
  return (
    <div className="list-group-item">
      <div className="row">
        <div className="col-sm-8">
          <h4 className="list-group-item-heading" style={titleStyle}>{todo.title}</h4>
          <p className="list-group-item-text">{todo.description}</p>
          <small className="text-muted">Created: {todo.created_at}</small>
        </div>
        <div className="col-sm-4 text-right">
          <button className={`btn btn-xs ${todo.is_completed ? 'btn-success' : 'btn-default'}`} onClick={onToggle}>
            {todo.is_completed ? 'Completed' : 'Mark Done'}
          </button>
          <button className="btn btn-xs btn-warning" style={{marginLeft:8}} onClick={onEdit}>Edit</button>
          <button className="btn btn-xs btn-danger" style={{marginLeft:8}} onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  )
}
