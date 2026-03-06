const TodoInput = ({ handleAdd, input, setInput }) => {
  return (
    <div>
      <label>
        <input className="border p-2 rounded w-64" type="text" value={input} placeholder="Enter your task" onChange={(e) => setInput(e.target.value)} />
      </label>
      <button className="bg-blue-500 text-white px-4 py-2 rounded ml-2 hover:bg-blue-700" onClick={handleAdd} >Add Todo</button>
    </div>
  );

}
export default TodoInput;