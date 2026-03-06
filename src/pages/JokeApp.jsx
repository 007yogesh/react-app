import { useEffect, useState } from "react";

const JokeApp = () => {
  const [joke, setJoke] = useState();
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    const res = await fetch('https://api.chucknorris.io/jokes/random');
    const data = await res.json();
    setJoke(data.value);
    setLoading(false);
  }

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="grid place-items-center space-y-4" >
      <h1 className="text-2xl font-bold text-center text-blue-600 mb-4">Rendom Joke</h1>
      {loading ? <p className="text-center">loading...</p> : <p className="text-center">{joke}</p>}<button className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-green-700" onClick={fetchJoke}>New Joke</button>
    </div>
  );
}
export default JokeApp;