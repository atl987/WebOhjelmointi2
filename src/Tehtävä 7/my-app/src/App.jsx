import { useState } from "react";

import "./App.css";
import NavBlock from "./components/NavBlock.jsx";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Search from "./components/Search.jsx";
import Add from "./components/Add.jsx";
// Luo edellä tehtyyn (tehtävässä 4) REST APIiin käyttöliittymä React:lla, jonka avulla voit lisätä (suom. ja engl. kielen vastine)
//ja hakea sanoja (syötetään suom. kielinen sana -> saadaan engl. kielinen sana käyttöliittymässä).

// Käytä funktionaalisia komponentteja ja mahdollisesti hook:eja saa käyttää apuna.

// Sovelluksessa voi olla omassa komponentissa sanojen lisäys ja toisessa komponentissa sanojen haku
//(sekä sivu josta pääsee joko sanojen lisäykseen tai hakuun). Sanojen haussa käyttäjä voi syöttää
// suomenkielisen sanan ja sen jälkeen hän saa englanninkielisen vastineen esim. painikkeen klikkauksella.
// Voit tarvittaessa lisätä REST APIin sellaisenkin vaihtoehdon rajapinnan metodista jossa postitat
//suomenkielisen sanan ja REST API vastaisi englanninkielisellä vastineella. Toinen vaihtoehto on että
// käytät jo olemassa olevaan parametrillista hakumetodia REST APIssa.

function Home() {
  return <h1>Home Page</h1>;
}

function Contact() {
  return <h1>Contact Page</h1>;
}
function App() {
  const [count, setCount] = useState(0);
  return (
    <BrowserRouter>
      <h1>Sanakirja</h1>
      <NavBlock></NavBlock>
      <Routes>
        <Route
          path="/hae/suomeksi"
          element={
            <Search title="Hae Suomeksi" url="http://localhost:3000/fin/" />
          }
        />

        <Route
          path="/hae/englanniksi"
          element={
            <Search title="Hae Englanniksi" url="http://localhost:3000/eng/" />
          }
        />
        <Route
          path="/lisaa/sana"
          element={<Add title="Lisää Sana" url="http://localhost:3000/" />}
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
