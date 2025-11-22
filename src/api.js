const BASE = 'http://localhost/todo-api/todo' // leave empty if backend is same origin; otherwise set 'http://localhost:8000' etc

async function handleJSONResponse(res) {
  const text = await res.text();
  try { return JSON.parse(text); } catch (e) { return text; }
}

export async function fetchTodos() {
  const res = await fetch(`${BASE}/read`);
  if (!res.ok) throw new Error('Failed to fetch todos');
  return handleJSONResponse(res);
}

export async function fetchTodo(id) {
  const res = await fetch(`${BASE}/show?id=${id}`);
  if (!res.ok) throw new Error('Failed to fetch todo');
  return handleJSONResponse(res);
}

export async function createTodo({ title, description }) {
  const res = await fetch(`${BASE}/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description })
  });
  if (!res.ok) throw new Error('Create failed');
  return handleJSONResponse(res);
}

export async function updateTodo({ id, title, description, is_completed }) {
  const res = await fetch(`${BASE}/update`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, title, description, is_completed })
  });
  if (!res.ok) throw new Error('Update failed');
  return handleJSONResponse(res);
}

export async function deleteTodo({ id }) {
  const res = await fetch(`${BASE}/delete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  });
  if (!res.ok) throw new Error('Delete failed');
  return handleJSONResponse(res);
}
