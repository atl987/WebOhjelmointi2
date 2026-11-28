import NavButton from "./NavButton.jsx";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

export default function NavBlock() {
  const url = "http://localhost:5173/";

  return (
    <nav>
      <NavButton link="/hae/suomeksi" text="Hae Suomeksi"></NavButton>

      <NavButton link="/hae/englanniksi" text="Hae Englanniksi"></NavButton>
      <NavButton link="/lisaa/sana" text="Lisää Sana"></NavButton>
    </nav>
  );
}
