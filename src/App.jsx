import { useState, useEffect } from 'react'
import { Plus, Trash2, Check } from 'lucide-react'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    
    setTodos([
      { id: Date.now(), text: inputValue, completed: false },
      ...todos
    ])
    setInputValue('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="container">
      <header>
        <h1>Todo List</h1>
      </header>

      <form className="input-group" onSubmit={addTodo}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit" className="add-btn">
          <Plus size={24} />
        </button>
      </form>

      <div className="todo-list">
        {todos.map(todo => (
          <div 
            key={todo.id} 
            className={`todo-item ${todo.completed ? 'completed' : ''}`}
          >
            <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
              <div className="checkbox">
                {todo.completed && <Check size={16} color="white" />}
              </div>
              <span className="text">{todo.text}</span>
            </div>
            <button 
              className="delete-btn"
              onClick={() => deleteTodo(todo.id)}
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
