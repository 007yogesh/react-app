import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
const Home = () => {

  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className={`p-10 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-black'}`}>
      <h1 className="text-2xl font-bold">Home Page 🏠</h1>
      <p>Current Theme: {theme}</p>
      <button
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
        onClick={toggleTheme}
      >
        Toggle Theme 🌙
      </button>
    </div>
  );
}
export default Home;