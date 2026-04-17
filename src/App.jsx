import React, { useState, useReducer } from 'react';
import './App.css';

// 1. Define the initial state and the reducer function
const initialState = [];

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case 'TOGGLE_TASK':
      return state.map(task =>
        task.id === action.payload ? { ...task, completed: !task.completed } : task
      );
    case 'DELETE_TASK':
      return state.filter(task => task.id !== action.payload);
    default:
      return state;
  }
}

function App() {
  // useReducer for the list, useState for the text input
  const [tasks, dispatch] = useReducer(reducer, initialState);
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch({ type: 'ADD_TASK', payload: inputValue });
      setInputValue('');
    }
  };

  return (
    <div className="todo-container">
      <h1>Task Manager</h1>
      
      <form onSubmit={handleSubmit} className="todo-input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add Task</button>
      </form>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
            <span onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}>
              {task.text}
            </span>
            <button 
              className="delete-btn" 
              onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      
      {tasks.length > 0 && (
        <p className="stats">
          {tasks.filter(t => t.completed).length} of {tasks.length} tasks completed
        </p>
      )}
    </div>
  );
}

export default App;