import { useEffect, useState } from "react";
import { Routes, Route, NavLink, Navigate, Outlet } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Tasks from "./pages/Tasks.jsx";
import AddTask from "./pages/AddTask.jsx";
import TaskDetails from "./pages/TaskDetails.jsx";
import Login from "./pages/Login.jsx";
import { createToken, getUser, saveToken, clearToken } from "./auth.js";

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [tasks, setTasks] = useState(() => load("tasks", []));
  const [user, setUser] = useState(getUser);

  useEffect(() => localStorage.setItem("tasks", JSON.stringify(tasks)), [tasks]);

  function login(username, remember) {
    saveToken(createToken(username, remember), remember);
    setUser(username);
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  const addTask = (task) =>
    setTasks([...tasks, { ...task, id: Date.now().toString(), raisedAt: new Date().toLocaleString() }]);
  const updateTask = (id, changes) => setTasks(tasks.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  return (
    <>
      <nav>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/tasks" end>Tasks</NavLink>
        <NavLink to="/tasks/add">Add Task</NavLink>
        <NavLink to="/completed">Completed Tasks</NavLink>
        {user ? <button onClick={logout}>Log out ({user})</button> : <NavLink to="/login">Log in</NavLink>}
      </nav>
      <main>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login onLogin={login} />} />
          {/* Protected parent route: children show only when logged in */}
          <Route element={user ? <Outlet /> : <Navigate to="/login" replace />}>
            <Route path="/" element={<Dashboard tasks={tasks} />} />
            <Route path="tasks">
              <Route index element={<Tasks tasks={tasks} />} />
              <Route path="add" element={<AddTask onAdd={addTask} />} />
              <Route path=":id" element={<TaskDetails tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />} />
            </Route>
            <Route path="completed" element={<Tasks tasks={tasks} completedOnly />} />
          </Route>
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </main>
    </>
  );
}
