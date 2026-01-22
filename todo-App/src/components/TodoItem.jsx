import { Draggable } from "@hello-pangea/dnd";
import { motion } from "framer-motion";
import { FaTrash, FaCheck } from "react-icons/fa";
import "./TodoItem.css";

function TodoItem({ todo, index, onDelete, onToggle, handleEmoji, addReaction }) {
  const emojis = ["👍", "❤️", "😂", "😮", "😢", "😡"];

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -50 }
  };

  // Helper to get color based on category
  const getCategoryColor = (category) => {
    switch (category) {
      case 'Personal': return 'var(--cat-personal)';
      case 'Work': return 'var(--cat-work)';
      case 'Urgent': return 'var(--cat-urgent)';
      case 'Health': return 'var(--cat-health)';
      default: return 'var(--cat-all)';
    }
  };

  return (
    <Draggable draggableId={String(todo.id)} index={index}>
      {(provided, snapshot) => (
        <motion.li
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          variants={variants}
          initial="hidden"
          animate="visible"
          exit="exit"
          layout
          style={{
            ...provided.draggableProps.style,
            background: getCategoryColor(todo.category), // Apply pastel color
            borderRadius: "16px",
            marginBottom: "12px",
            padding: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: snapshot.isDragging ? "0 8px 20px rgba(0,0,0,0.1)" : "0 2px 5px rgba(0,0,0,0.05)",
            border: "1px solid rgba(255,255,255,0.6)",
            color: "#2c3e50" // Dark text for pastel background
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
            <div
              onClick={() => onToggle(todo.id)}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: '2px solid rgba(0,0,0,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                background: todo.isCompleted ? '#5c9a60' : 'white',
                borderColor: todo.isCompleted ? '#5c9a60' : 'rgba(0,0,0,0.1)'
              }}
            >
              {todo.isCompleted && <FaCheck size={12} color="white" />}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <span style={{
                textDecoration: todo.isCompleted ? "line-through" : "none",
                opacity: todo.isCompleted ? 0.6 : 1,
                fontWeight: 600,
                fontSize: '1.05rem',
                color: '#34495e'
              }}>
                {todo.text}
              </span>
              <span style={{ fontSize: '0.75em', opacity: 0.7, fontWeight: 500 }}>
                {todo.category} • {new Date(todo.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ position: "relative" }}>
              <button
                onClick={() => handleEmoji(todo.id)}
                style={{
                  background: 'rgba(255,255,255,0.5)',
                  border: '1px solid rgba(255,255,255,0.5)',
                  padding: '6px',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  filter: 'none',
                  boxShadow: 'none',
                  minWidth: '32px'
                }}
              >
                {todo.selectedEmoji || "🤍"}
              </button>

              {todo.showEmoji && (
                <div className="emoji-popup">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => addReaction(todo.id, emoji)}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => onDelete(todo.id)}
              style={{
                background: 'white',
                color: '#ff6b6b',
                border: '1px solid #ffcdd2',
                padding: '8px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <FaTrash size={14} />
            </button>
          </div>
        </motion.li>
      )}
    </Draggable>
  );
}

export default TodoItem;
