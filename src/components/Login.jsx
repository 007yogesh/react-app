import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      login(email);
      navigate('/dashboard');
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">Login</h1>
      <form onSubmit={handleLogin}>
        <input className="border p-2 rounded w-full mb-4" type="email" placeholder="Enter your email.." onChange={(e) => setEmail(e.target.value)} />
        <input className="border p-2 rounded w-full mb-4" type="password" placeholder="enter your password.." onChange={(e) => setPassword(e.target.value)} />
        <button className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-700">
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;