import { useState, useEffect, useRef } from 'react'
import './index.css'

// The ASP.NET API from ../backend (dotnet run)
const API_URL = 'http://localhost:5195/api/todos'

function App() {
  const [todos, setTodos] = useState([])
  const [newTitle, setNewTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [newPriority, setNewPriority] = useState('Medium')
  const editInputRef = useRef(null)

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTodos(data))
  }, [])

  useEffect(() => {
    if (editingId !== null) {
      editInputRef.current.focus()
    }
  } , [editingId])
  function addTodo() {
    if (!newTitle.trim()) return
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle, isComplete: false})
    })
      .then(res => res.json())
      .then(todo => {
        setTodos([...todos, todo])
        setNewTitle('')
      })
  }

  function toggleComplete(id) {
    fetch(`${API_URL}/${id}/complete`, {
      method: 'PUT'
    })
      .then(() => {
        setTodos(todos.map(t =>
          t.id === id ? { ...t, isComplete: !t.isComplete } : t
        ))
      })
  }

  function toggleUpdate(id, title) {
    if (!title.trim()) {
      setEditingId(null)
      setEditingTitle('')
      return
    }
    fetch(`${API_URL}/${id}/update`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
      .then(() => {
        setTodos(todos.map(t =>
          t.id === id ? { ...t, title } : t
        ))
      })
      .finally(() => {
        setEditingId(null)
        setEditingTitle('')
      })
  }

  function toggleUpdatePriority(id, priority) {
    fetch(`${API_URL}/${id}/priority`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priority })
    })
      .then(() => {
        setTodos(todos.map(t =>
          t.id === id ? { ...t, priority } : t
        ))
      })
  }

  function deleteTodo(id) {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
      .then(() => {
        setTodos(todos.filter(t => t.id !== id))
      })
  }
  function getPriorityClass(priority) {
    switch(priority) {
      case 'High':
        return 'priority-high'
      case 'Medium':
        return 'priority-medium'
      case 'Low':
        return 'priority-low'
      default:
        return ''
    }
  }

  return (
    <div className="container">
      <h1>To-do List</h1>
      <div className="input-row">
        <input
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') addTodo()
            if (e.key === 'Escape') setNewTitle('')
          }}
          placeholder="New todo..."
        />
        
        <button disabled={newTitle.trim() === ""} onClick={addTodo}>
          Add
        </button>
      </div>

      <div className="stats">
        <span>{todos.filter(t => t.isComplete).length} out of {todos.length} completed</span>
      </div>

      <ul>
        {todos.length === 0 ? (
          <li className="empty">No todos yet. Add one above!</li>
        ) : (

          todos.sort((a, b) => a.isComplete - b.isComplete).map(todo => (
            <li key={todo.id} className={`todo-item ${getPriorityClass(todo.priority)}`}>
              <span
                className={`todo-title ${todo.isComplete ? 'done' : ''}`}
                onClick={() => toggleComplete(todo.id)}
              >
            {editingId === todo.id
                ? <input ref={editInputRef} className ="edit-input"
                    type="text"
                    value={editingTitle}
                    onChange={e => setEditingTitle(e.target.value)}
                    onBlur={() => toggleUpdate(todo.id, editingTitle)}
                    onKeyDown={e => e.key === 'Enter' && toggleUpdate(todo.id, editingTitle)}
                  />
                : todo.title
              }
            </span>
            <select className = "priority-select"
              value={todo.priority || ''}
              onChange={e => toggleUpdatePriority(todo.id, e.target.value)}
            >
              <option value="">No priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>✕</button>
            <button className="update-btn" onClick={() => {
              setEditingId(todo.id)
              setEditingTitle(todo.title)
            }}>✎</button>
          </li>
        )))}
      </ul>
    </div>
  )
}

export default App


