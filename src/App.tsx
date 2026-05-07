import { useState, useEffect } from 'react';
import type { Todo } from './types';
import './App.css';

function App() {
  // Initialize state from localStorage if it exists
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("my_todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  // Sync to localStorage whenever 'todos' changes
  useEffect(() => {
    localStorage.setItem("my_todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload on submit
    if (!input.trim()) return;
    
    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      isCompleted: false,
    };
    setTodos([newTodo, ...todos]); // Newest tasks at the top
    setInput('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const completedCount = todos.filter(t => t.isCompleted).length;

  return (
    <div className="app-container">
      <header>
        <h1>Todo List</h1>
        <p className="stats">
          {completedCount} of {todos.length} tasks completed
        </p>
      </header>

      <form onSubmit={addTodo} className="input-group">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="What needs to be done?"
        />
        <button type="submit" className="add-btn">Add Task</button>
      </form>

      <main>
        {todos.length === 0 ? (
          <div className="empty-state">
            <p>Your list is empty. Relax or add a task!</p>
          </div>
        ) : (
          <ul className="todo-list">
            {todos.map(todo => (
              <li key={todo.id} className={todo.isCompleted ? 'completed' : ''}>
                <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
                  <div className="checkbox">
                    {todo.isCompleted && "✓"}
                  </div>
                  <span>{todo.text}</span>
                </div>
                <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default App;