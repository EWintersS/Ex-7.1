import { useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState("");

  const getHome = async () => {
    const res = await axios.get("http://localhost:5000/");
    setData(JSON.stringify(res.data, null, 2));
  };

  const getDashboard = async () => {
    try {
      const res = await axios.get("http://localhost:5000/dashboard", {
        headers: { Authorization: "react123" }
      });
      setData(JSON.stringify(res.data, null, 2));
    } catch (err) {
      setData(err.response.data.error);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>React + Middleware API Demo</h2>
      <button onClick={getHome}>Get Home</button>
      <button onClick={getDashboard}>Get Dashboard</button>
      <pre>{data}</pre>
    </div>
  );
}

export default App;
