import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import JokeApp from "./pages/JokeApp";
import TodoApp from "./pages/TodoApp";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import DjangoTest from "./components/DjangoTest";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/TodoApp" element={<TodoApp />} />
        <Route path="/JokeApp" element={<JokeApp />} />
        <Route path="/django" element={<DjangoTest />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;