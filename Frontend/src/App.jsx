import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Register from "./Components/register";
import Login from "./Components/login";
import Dashboard from "./Components/dashboard";

function App() {
  const [login, setLogin] = useState(false);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login setLogin={setLogin} />}/>
        <Route path="/dashboard" element={login ? <Dashboard setLogin={setLogin} /> : <Navigate to="/login" />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

