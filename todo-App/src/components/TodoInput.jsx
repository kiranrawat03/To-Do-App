import { useState } from "react";
import { FaPlus } from "react-icons/fa";

function TodoInput({ onAddTodo }) {
    const [text, setText] = useState("");
    const [category, setCategory] = useState("Personal");

    const handleAdd = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onAddTodo(text, category);
        setText("");
    };

    const categories = ["Personal", "Work", "Urgent", "Health"];

    return (
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(0,0,0,0.1)',
                    background: 'rgba(255,255,255,0.8)',
                    color: '#2c3e50',
                    outline: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                }}
            >
                {categories.map(c => <option key={c} value={c} style={{ color: '#333' }}>{c}</option>)}
            </select>

            <input
                type="text"
                placeholder="Add a new task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(0,0,0,0.1)',
                    background: 'rgba(255,255,255,0.8)',
                    color: '#2c3e50',
                    fontSize: '1rem',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                    outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
            />

            <button type="submit" style={{
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none'
            }}>
                <FaPlus />
            </button>
        </form>
    );
}

export default TodoInput;