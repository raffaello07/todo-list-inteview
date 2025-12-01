import React, { useState } from "react";
import "./App.css";

export interface ToDo {
  id: number;
  text: string;
  completed: boolean;
}
const TodoApp = () => {
  const [todos, setTodos] = useState<ToDo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all"); // 'all' | 'completed' | 'pending'

  const addTodo = () => {
    // TODO: add a new todo
  };

  const toggleTodo = (id) => {
    // TODO: toggle completed
  };

  const filteredTodos = []; // TODO: compute based on filter

  return <p>todo list will go here</p>;
};

export default TodoApp;
