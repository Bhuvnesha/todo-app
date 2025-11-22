import React, { useEffect, useState } from 'react'

export default function TodoForm({ initial, onCreate, onUpdate, onCancel }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [isCompleted, setIsCompleted] = useState(0)

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || '')
      setDescription(initial.description || '')
      setIsCompleted(initial.is_completed || 0)
    } else {
      setTitle('')
      setDescription('')
      setIsCompleted(0)
    }
  }, [initial])

  function submit(e) {
    e.preventDefault()
    if (!title.trim()) return alert('Title required')
    const payload = {
      title: title.trim(),
      description: description.trim()
    }

    if (initial && initial.id) {
      onUpdate({ id: initial.id, ...payload, is_completed: isCompleted })
    } else {
      onCreate(payload)
    }

    // Clear if created
    if (!initial) {
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form onSubmit={submit}>
      <div className="form-group">
        <label>Title</label>
        <input className="form-control" value={title} onChange={e => setTitle(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea className="form-control" rows="3" value={description} onChange={e => setDescription(e.target.value)} />
      </div>

      {initial && (
        <div className="checkbox">
          <label>
            <input type="checkbox" checked={!!isCompleted} onChange={e => setIsCompleted(e.target.checked ? 1 : 0)} /> Completed
          </label>
        </div>
      )}

      <div>
        <button type="submit" className="btn btn-primary">{initial ? 'Update' : 'Create'}</button>
        {initial ? (
          <button type="button" className="btn btn-default" style={{marginLeft: '8px'}} onClick={onCancel}>Cancel</button>
        ) : null}
      </div>
    </form>
  )
}
