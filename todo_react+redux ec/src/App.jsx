import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTodos, addTodo, deleteTodo, toggleTodo, editTodo } from './redux/actioncreators';
import './App.css';

function App() {
    const dispatch = useDispatch();
    const { items, loading, error } = useSelector(state => state.todos);
    const [newTodoText, setNewTodoText] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editingText, setEditingText] = useState('');

    useEffect(() => {
        dispatch(fetchTodos());
    }, [dispatch]);

    const handleAddTodo = (e) => {
        e.preventDefault();
        if (newTodoText.trim()) {
            dispatch(addTodo(newTodoText));
            setNewTodoText('');
        }
    };

    const handleDelete = (id) => {
        dispatch(deleteTodo(id));
    };

    const handleToggle = (id) => {
        dispatch(toggleTodo(id));
    };

    const handleEdit = (id, text) => {
        setEditingId(id);
        setEditingText(text);
    };

    const handleSaveEdit = (id) => {
        if (editingText.trim()) {
            dispatch(editTodo(id, editingText));
            setEditingId(null);
            setEditingText('');
        }
    };

    return (
        <div className="app-container">
            <h1>Список завдань</h1>
            <form onSubmit={handleAddTodo}>
                <input
                    type="text"
                    value={newTodoText}
                    onChange={(e) => setNewTodoText(e.target.value)}
                    placeholder="Додати нове завдання"
                />
                <button type="submit" disabled={loading}>Додати</button>
            </form>
            {loading && <p>Завантаження...</p>}
            {error && <p style={{ color: 'red' }}>Помилка: {error}</p>}
            <ul className="todo-list">
                {items.map(todo => (
                    <li key={todo.id} className="todo-item">
                        {editingId === todo.id ? (
                            <>
                                <input
                                    type="text"
                                    value={editingText}
                                    onChange={(e) => setEditingText(e.target.value)}
                                />
                                <button onClick={() => handleSaveEdit(todo.id)}>Зберегти</button>
                            </>
                        ) : (
                            <>
                <span
                    style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
                    onClick={() => handleToggle(todo.id)}
                >
                  {todo.text}
                </span>
                                <div>
                                    <button onClick={() => handleEdit(todo.id, todo.text)}>Редагувати</button>
                                    <button onClick={() => handleDelete(todo.id)}>Видалити</button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;