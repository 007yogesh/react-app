import { useState, useEffect } from "react";
import TodoItem from "./TodoItem";
import TodoInput from "./TodoInput";

const TodoApp = () => {

  const [todos, setTodos] = useState(JSON.parse(localStorage.getItem(('todos'))) || []);
  const [input, setInput] = useState('');
  useEffect(() => { localStorage.setItem('todos', JSON.stringify(todos)) }, [todos]);

  const handleAdd = (e) => {
    setTodos([...todos, { text: input, done: false }]);
    setInput("");
  }
  const handaleDelete = (index) => {
    setTodos(todos.filter((item, i) => i !== index))
  }

  const handaleCompleted = (index) => {
    setTodos(todos.map((todo, i) => i === index ? { ...todo, done: !todo.done } : todo));

  }
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-center text-blue-600 mb-4">TodoApp</h1>
      <TodoInput input={input} handleAdd={handleAdd} setInput={setInput}></TodoInput>
      <div>
        {todos.map((todo, index) => (

          <TodoItem key={index} text={todo.text} done={todo.done} index={index} onDelete={handaleDelete} onComplete={handaleCompleted}></TodoItem>

        ))}
      </div>
    </div>);
};

export default TodoApp;