import { useState, useEffect } from 'react';
import './App.css';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import { DragDropContext } from '@hello-pangea/dnd';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, category = 'Personal') => {
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      isCompleted: false,
      category,
      createdAt: new Date().toISOString(),
      showEmoji: false,
      selectedEmoji: null,
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(todos);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setTodos(items);
  };

  const handleEmoji = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, showEmoji: true } : t)));
  };

  const addReaction = (id, emoji) => {
    setTodos(
      todos.map((t) => {
        if (t.id !== id) return t;
        const isSame = t.selectedEmoji === emoji;
        return {
          ...t,
          selectedEmoji: isSame ? null : emoji, // Toggle
          showEmoji: false,
        };
      })
    );
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesCategory = activeCategory === 'All' || todo.category === activeCategory;
    const matchesStatus =
      filter === 'all'
        ? true
        : filter === 'completed'
        ? todo.isCompleted
        : !todo.isCompleted;
    return matchesCategory && matchesStatus;
  });

  const categories = ['All', 'Personal', 'Work', 'Urgent', 'Health'];

  return (
    <div className="glass-container">
      <div>
        <h1>✨ To-Do List</h1>
        <div className="categories-container">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`category-chip ${activeCategory === cat ? 'selected' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <TodoInput onAddTodo={addTodo} />

      <div className="filter-container">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <TodoList
          todos={filteredTodos}
          onDelete={deleteTodo}
          onToggle={toggleComplete}
          handleEmoji={handleEmoji}
          addReaction={addReaction}
        />
      </DragDropContext>
    </div>
  );
}

export default App;
