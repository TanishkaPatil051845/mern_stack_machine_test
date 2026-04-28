import { useEffect, useState } from 'react'
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import './App.css'

function App() {
  const [page, setPage] = useState("login");
  useState("login");

  return (
    <div>
      {page === "login" && <Login onPageChange={setPage} />}
      {page === "register" && <Register onPageChange={setPage} />}
      {page === "dashboard" && <Dashboard />}
    </div>
  )
}

export default App
