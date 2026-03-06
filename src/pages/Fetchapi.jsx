import { useEffect, useState } from "react";

const Fetchapi = () => {
  const [fetchdata, setFetchData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setFetchData(data))
      .catch((error) => console.log(error));

  }, []);

  return (
    <div>
      <ul>
        {
          fetchdata.map((apidata) => {
            return <li key={apidata.id}>{apidata.title}----{apidata.body}</li>
          })
        }
      </ul>
    </div>
  );
};

export default Fetchapi;