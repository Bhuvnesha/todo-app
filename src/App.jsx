import React, { useEffect, useState } from 'react'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

export default function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(null) // todo being edited

  async function load() {
    setLoading(true)
    try {
      const data = await fetchTodos()
      setTodos(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error(err)
      alert('Error loading todos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function handleCreate(payload) {
    try {
      await createTodo(payload)
      await load()
    } catch (err) {
      console.error(err)
      alert('Create failed')
    }
  }

  async function handleUpdate(payload) {
    try {
      await updateTodo(payload)
      setEditing(null)
      await load()
    } catch (err) {
      console.error(err)
      alert('Update failed')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this todo?')) return
    try {
      await deleteTodo({ id })
      await load()
    } catch (err) {
      console.error(err)
      alert('Delete failed')
    }
  }

  return (
    <div className="container">
      <h1 className="app-title">Todo CRUD — React + Vite + Bootstrap 3</h1>

      <div className="row">
        {/* Left: Form (col-md-4) */}
        <div className="col-md-4">
          <div className="panel panel-default">
            <div className="panel-heading">
              <strong>{editing ? 'Edit Todo' : 'Create Todo'}</strong>
            </div>
            <div className="panel-body">
              <TodoForm
                initial={editing}
                onCreate={handleCreate}
                onUpdate={handleUpdate}
                onCancel={() => setEditing(null)}
              />
            </div>
          </div>
        </div>

        {/* Right: List (col-md-8) */}
        <div className="col-md-8">
          <div className="panel panel-primary">
            <div className="panel-heading">
              <strong>Todos</strong>
              <span className="pull-right">{loading ? 'Loading...' : `${todos.length} items`}</span>
            </div>
            <div className="panel-body">
              <TodoList
                todos={todos}
                onEdit={(t) => setEditing(t)}
                onDelete={(id) => handleDelete(id)}
                onToggle={async (t) => {
                  // toggle is_completed
                  const payload = {
                    id: t.id,
                    title: t.title,
                    description: t.description,
                    is_completed: t.is_completed ? 0 : 1
                  }
                  await handleUpdate(payload)
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
