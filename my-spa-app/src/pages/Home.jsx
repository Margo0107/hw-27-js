import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";

export default function Home() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const addTodo = (Text) => {
    setTodos([...todos, Text]);
  };

  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  return (
    <div>
      <h1>Home</h1>
      <TodoForm addTodo={addTodo} />
      <ul>
        {todos.map((t, i) => (
          <li key={i}>
            {t} <button className="btnDel" onClick={() => removeTodo(i)}>Delete ❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
