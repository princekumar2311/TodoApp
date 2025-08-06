import React, { useState } from 'react';

export default function TodoApp() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState('');

    const addTask = () => {
        if (input.trim() === '') return;
        setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
        setInput('');
    };

    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const deleteTask = (id) => {
    // Create new array without the task having the matching id
    const updatedTasks = tasks.filter((task) => task.id !== id);
    
    // Update the state
    setTasks(updatedTasks);
    };
    return (
        <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
            <h2>📝 Todo List</h2>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter a task"
                    style={{ flex: 1, padding: '8px' }}
                />
                <button onClick={addTask} style={{ padding: '8px 12px' }}>
                    Add
                </button>
            </div>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {tasks.map((task) => (
                    <li
                        key={task.id}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '10px',
                            background: '#f9f9f9',
                            padding: '8px 10px',
                            borderRadius: '4px',
                            textDecoration: task.completed ? 'line-through' : 'none'
                        }}
                    >
                        <span onClick={() => toggleTask(task.id)} style={{ cursor: 'pointer' }}>
                            {task.text}
                        </span>
                        <button onClick={() => deleteTask(task.id)} style={{ color: 'red' }}>
                            ❌
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
