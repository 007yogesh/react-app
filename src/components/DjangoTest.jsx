import { useState, useEffect } from 'react';

const DjangoTest = () => {
  const [message, setMessage] = useState('');
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    // Hello message
    fetch('http://127.0.0.1:8000/api/hello/')
      .then(res => res.json())
      .then(data => setMessage(data.message));

    // Todos
    fetch('http://127.0.0.1:8000/api/todos/')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-blue-600">Django + React 🎉</h1>
      <p className="mt-4">{message}</p>
      <h2 className="text-xl font-bold mt-6 mb-2">Todos:</h2>
      {todos.map((todo) => (
        <div key={todo.id} className="p-2 border-b">
          <p>{todo.title}</p>
        </div>
      ))}
    </div>
  );
}

export default DjangoTest;