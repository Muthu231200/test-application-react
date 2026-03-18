import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import type { Todo } from "./types/todo";

import {
  Container,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  Checkbox,
  IconButton,
  Button,
  Stack
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState("all");

  // ✅ Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) setTodos(JSON.parse(stored));
  }, []);

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // ✅ Filter logic
  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <Container
  maxWidth={false}
  sx={{
    mt: 0,
    minHeight: "100vh",
  
    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    backgroundImage:
      "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')",
    backgroundSize: "cover",
    backgroundPosition: "cover"
  }}
>
     <Card
  sx={{
    borderRadius: 3,
    boxShadow: 4,
    backdropFilter: "blur(10px)"
  }}
>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            Modern Todo App
          </Typography>

          <TodoForm onAdd={addTodo} />

          {/* Filters */}
          <Stack direction="row" spacing={1} justifyContent="center" mb={2}>
            <Button onClick={() => setFilter("all")}>All</Button>
            <Button onClick={() => setFilter("active")}>Active</Button>
            <Button onClick={() => setFilter("completed")}>
              Completed
            </Button>
          </Stack>

          <List>
            {filteredTodos.map((todo) => (
              <ListItem
                key={todo.id}
                secondaryAction={
                  <IconButton onClick={() => deleteTodo(todo.id)}>
                    <DeleteIcon color="error" />
                  </IconButton>
                }
              >
                <Checkbox
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />

                <span
                  style={{
                    textDecoration: todo.completed
                      ? "line-through"
                      : "none"
                  }}
                >
                  {todo.title}
                </span>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Container>
  );
}

export default App;