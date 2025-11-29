import React from 'react';
import './TodoList.css';

const TodoList = ({ todos, updateTodo, deleteTodo }) => {
    return (
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => updateTodo({ ...todo, completed: !todo.completed })}
                    />
                    <span className={todo.completed ? 'completed' : ''}>
                        {todo.title}
                    </span>
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
};

export default TodoList;
