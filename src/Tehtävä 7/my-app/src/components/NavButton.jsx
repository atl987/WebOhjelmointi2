import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

export default function NavButton({ link, text }) {
  return (
    <Link to={link}>
      <button className="button-nav">{text}</button>
    </Link>
  );
}
