import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <nav className={`p-4 flex gap-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-blue-600'}`}>
      <Link className="text-white font-bold hover:text-yellow-300" to="/">Home</Link>
      <Link className="text-white font-bold hover:text-yellow-300" to="/about">About</Link>
      <Link className="text-white font-bold hover:text-yellow-300" to="/contact">Contact</Link>
      <Link className="text-white font-bold hover:text-yellow-300" to="/TodoApp">Todo App</Link>
      <Link className="text-white font-bold hover:text-yellow-300" to="/JokeApp">Joke App</Link>
      <Link className="text-white font-bold hover:text-yellow-300" to="/login">Login</Link>
    </nav>

  );
}

export default Navbar;