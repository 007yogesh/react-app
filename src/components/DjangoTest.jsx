import { useState, useEffect } from 'react';

const DjangoTest = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await fetch('https://007yogesh.pythonanywhere.com/api/todos/');
    const data = await res.json();
    setTodos(data);
  }

  const addTodo = async () => {
    await fetch('https://007yogesh.pythonanywhere.com/api/todos/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input, done: false })
    });
    setInput('');
    fetchTodos();
  }

  const deleteTodo = async (id) => {
    await fetch(`https://007yogesh.pythonanywhere.com/api/todos/${id}/`, {
      method: 'DELETE',
    });
    fetchTodos();
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">Django Todos 🎉</h1>
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="नया todo लिखो"
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={addTodo}
        >
          Add
        </button>
      </div>
      {todos.map((todo) => (
        <div key={todo.id} className="flex justify-between p-2 border-b">
          <p>{todo.title}</p>
          <button
            className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700"
            onClick={() => deleteTodo(todo.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default DjangoTest;