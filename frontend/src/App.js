import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        fetch('/api/todos')
            .then((response) => response.json())
            .then((data) => setTodos(data))
            .catch((error) => console.error('Error fetching todos:', error));
    }, []);

    const addTodo = (todo) => {
        fetch('/api/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(todo),
        })
            .then((response) => response.json())
            .then((newTodo) => setTodos([...todos, newTodo]))
            .catch((error) => console.error('Error adding todo:', error));
    };

    const updateTodo = (updatedTodo) => {
        fetch(`/api/todos/${updatedTodo.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedTodo),
        })
            .then((response) => response.json())
            .then((data) => {
                setTodos(
                    todos.map((todo) => (todo.id === updatedTodo.id ? data : todo))
                );
            })
            .catch((error) => console.error('Error updating todo:', error));
    };

    const deleteTodo = (id) => {
        fetch(`/api/todos/${id}`, {
            method: 'DELETE',
        })
            .then(() => {
                setTodos(todos.filter((todo) => todo.id !== id));
            })
            .catch((error) => console.error('Error deleting todo:', error));
    };

    return (
        <div className="container">
            <h1>Todo App</h1>
            <TodoForm addTodo={addTodo} />
            <TodoList
                todos={todos}
                updateTodo={updateTodo}
                deleteTodo={deleteTodo}
            />
        </div>
    );
}

export default App;
