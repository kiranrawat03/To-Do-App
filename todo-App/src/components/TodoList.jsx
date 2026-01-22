import { Droppable } from "@hello-pangea/dnd";
import TodoItem from "./TodoItem";
import { AnimatePresence } from "framer-motion";

function TodoList({ todos, onDelete, onToggle, handleEmoji, addReaction }) {
    if (todos.length === 0) {
        return (
            <div style={{ color: 'rgba(255,255,255,0.6)', marginTop: '20px' }}>
                No tasks here! Add one above.
            </div>
        );
    }

    return (
        <Droppable droppableId="todo-list">
            {(provided) => (
                <ul
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    style={{ listStyle: "none", padding: 0, margin: 0, width: "100%" }}
                >
                    <AnimatePresence>
                        {todos.map((todo, index) => (
                            <TodoItem
                                key={todo.id}
                                index={index}
                                todo={todo}
                                onDelete={onDelete}
                                onToggle={onToggle}
                                handleEmoji={handleEmoji}
                                addReaction={addReaction}
                            />
                        ))}
                    </AnimatePresence>
                    {provided.placeholder}
                </ul>
            )}
        </Droppable>
    );
}

export default TodoList;