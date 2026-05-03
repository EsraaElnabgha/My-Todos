import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [inputValue, setInputValue] = useState("")

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTask() {
    if (inputValue.trim() === "") return
    setTodos([...todos, { text: inputValue.trim(), completed: false }])
    setInputValue("")
  }

  function toggleTask(index) {
    setTodos(todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  function deleteTask(index) {
    setTodos(todos.filter((_, i) => i !== index))
  }

  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="page-wrapper">
      {/* Background Stickers */}
      <img src="/images/cute-chick.png" alt="" className="bg-sticker sticker-1" />
      <img src="/images/strong-chick.png" alt="" className="bg-sticker sticker-2" />
      <img src="/images/brilliant-bulb.png" alt="" className="bg-sticker sticker-3" />
      <img src="/images/you-are-strong.png" alt="" className="bg-sticker sticker-4" />

      <div className="app-container">
        {/* Header */}
        <div className="app-header">
          <h1>🐥 My Todos 🐥</h1>
          <p>stay organized, get things done</p>
        </div>

        {/* Notepad Card */}
        <div className="notepad">
          <div className="notepad-content">
            {/* Input */}
            <div className="input-area">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTask()}
                placeholder="Write something..."
              />
              <button className="add-btn" onClick={addTask}>+ Add</button>
            </div>

            {/* Task Count */}
            {todos.length > 0 && (
              <div style={{ textAlign: 'center', marginTop: '10px' }}>
                <span className="task-count">
                  {completedCount}/{todos.length} done
                </span>
              </div>
            )}

            {/* Task List */}
            {todos.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>No notes yet</h3>
                <p>Start writing your tasks above</p>
              </div>
            ) : (
              <ul className="task-list">
                {todos.map((todo, index) => (
                  <li key={index} className={`task-item ${todo.completed ? 'completed' : ''}`}>
                    <label className="task-checkbox">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTask(index)}
                      />
                      <span className="checkmark">
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </label>
                    <span className="task-text">{todo.text}</span>
                    <button className="delete-btn" onClick={() => deleteTask(index)}>✕</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="app-footer">
          BUILT WITH REACT + VITE
        </div>
      </div>
    </div>
  )
}

export default App
