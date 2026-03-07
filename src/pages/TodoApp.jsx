import { useState, useEffect } from "react";
import TodoItem from "./TodoItem";
import TodoInput from "./TodoInput";

const TodoApp = () => {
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

  const handleAdd = async () => {
    await fetch('https://007yogesh.pythonanywhere.com/api/todos/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input, done: false })
    });
    setInput("");
    fetchTodos();
  }

  const handaleDelete = async (id) => {
    await fetch(`https://007yogesh.pythonanywhere.com/api/todos/${id}/`, {
      method: 'DELETE',
    });
    fetchTodos();
  }

  const handaleCompleted = async (id, done) => {
    await fetch(`https://007yogesh.pythonanywhere.com/api/todos/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !done })
    });
    fetchTodos();
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-center text-blue-600 mb-4">TodoApp</h1>
      <TodoInput input={input} handleAdd={handleAdd} setInput={setInput} />
      <div>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            text={todo.title}
            done={todo.done}
            index={todo.id}
            onDelete={handaleDelete}
            onComplete={() => handaleCompleted(todo.id, todo.done)}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoApp;