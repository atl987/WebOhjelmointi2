import "../App.css";
async function buttonSearch(url) {
  var finElement = document.getElementById("finnishInput");
  var finnishWord = finElement.value;

  var engElement = document.getElementById("englishInput");
  var englishWord = engElement.value;
  console.log("clicked");
  const fullUrl = url + finnishWord + "/" + englishWord;
  const response = await fetch(fullUrl, {
    method: "POST",
  });
  const status = response.status;
  var confirm = document.getElementById("confirm");
  if (status === 200) {
    confirm.innerHTML = "Sanapari lisätty onnistuneesti";
    var finOut = document.getElementById("finnishOutput");
    finOut.innerHTML = finnishWord;
    var engOut = document.getElementById("englishOutput");

    engOut.innerHTML = englishWord;
  } else {
    confirm.innerHTML = "Tapahtui virhe, sanaparia ei lisätty";
  }
}
export default function Add({ title, url }) {
  return (
    <>
      <div className="center">
        <h1>{title}</h1>
        <input
          id="finnishInput"
          className="input"
          placeholder="Syötä sana suomeksi"
        ></input>
        <input
          id="englishInput"
          className="input"
          placeholder="Syötä sana englanniksi"
        ></input>
        <div className="center">
          <button className="button-nav" onClick={() => buttonSearch(url)}>
            Lisää
          </button>
        </div>
      </div>
      <h1 id="confirm"></h1>
      <div className="center">
        <output id="finnishOutput" className="output"></output>=
        <output id="englishOutput" className="output"></output>
      </div>
    </>
  );
}
