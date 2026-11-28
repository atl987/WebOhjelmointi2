import { useState } from "react";

import "../App.css";
async function buttonSearch(url) {
  var searchElement = document.getElementById("searchInput");
  var searchTerm = searchElement.value;
  console.log("clicked");
  const fullUrl = url + searchTerm;
  const response = await fetch(fullUrl, {
    method: "GET",
  });
  const text = await response.text();
  var searchValueElement = document.getElementById("searchValueOutput");
  searchValueElement.innerHTML = searchTerm;
  var searchResultElement = document.getElementById("searchResultOutput");
  searchResultElement.innerHTML = text;
  console.log("response:", response);
  console.log("response for search term", searchTerm, ":", text);
}
export default function Search({ title, url }) {
  return (
    <>
      <div className="center">
        <h1>{title}</h1>
        <input
          id="searchInput"
          className="input"
          placeholder="Syötä sana"
        ></input>
        <button className="button-nav" onClick={() => buttonSearch(url)}>
          Hae
        </button>
      </div>
      <h1>Hakutulos</h1>
      <div className="center">
        <output id="searchValueOutput" className="output"></output>=
        <output id="searchResultOutput" className="output"></output>
      </div>
    </>
  );
}
