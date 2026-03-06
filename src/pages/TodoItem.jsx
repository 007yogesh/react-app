const TodoItem = ({ text, done, index, onDelete, onComplete }) => {
  return (<div className="flex items-center justify-between p-2 border-b">
    <span onClick={() => onComplete(index)} style={{ textDecoration: done ? "line-through" : "none", cursor: "pointer" }}>{text}</span><button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700" onClick={() => { onDelete(index) }}>
      Delete</button >
  </div >);
}
export default TodoItem;