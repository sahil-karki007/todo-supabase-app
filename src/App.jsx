import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // Fetch Todos
  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .order("id", { ascending: false });

    if (error) console.log(error);
    else setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add Todo
  const addTodo = async () => {
    if (!task) return;

    await supabase.from("todos").insert([{ task }]);
    setTask("");
    fetchTodos();
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    await supabase.from("todos").delete().eq("id", id);
    fetchTodos();
  };

  // Toggle Complete
  const toggleTodo = async (id, status) => {
    await supabase
      .from("todos")
      .update({ is_completed: !status })
      .eq("id", id);

    fetchTodos();
  };

  return (
    <div className="container">
      <h1>Todo App</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              className={todo.is_completed ? "completed" : ""}
              onClick={() => toggleTodo(todo.id, todo.is_completed)}
            >
              {todo.task}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;