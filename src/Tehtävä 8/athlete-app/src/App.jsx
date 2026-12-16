import "./App.css";
import MenuView from "./components/MenuView";
import { useEffect, useState } from "react";
import CONSTANTS from "./constants.js";

const SERVER_PORT = CONSTANTS.SERVER_PORT;

function App() {
  const [athletes, setAthletes] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    fetch("http://localhost:3000/athletes")
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed with ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          console.log("data", data);
          setAthletes(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "loading") return <p>Loading athletes...</p>;
  if (status === "error")
    return (
      <p>Could not load athletes. Is the API running on port {SERVER_PORT}?</p>
    );

  return (
    <>
      <MenuView athletes={athletes} setAthletes={setAthletes}></MenuView>
    </>
  );
}

export default App;
