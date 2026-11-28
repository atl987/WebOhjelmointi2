import express from "express";
const port = 3000;
const app = express();
import fs from "fs";
/*CORS isn’t enabled on the server, this is due to security reasons by default,
so no one else but the webserver itself can make requests to the server.*/
// Add headers
app.use(function (req, res, next) {
  // Website you wish to allow to connect
  res.setHeader("Access-Control-Allow-Origin", "*");

  // Request methods you wish to allow
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE",
  );

  // Request headers you wish to allow
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, Accept, Content-Type, X-Requested-With, X-CSRF-Token",
  );

  // Set to true if you need the website to include cookies in the requests sent
  // to the API (e.g. in case you use sessions)
  res.setHeader("Access-Control-Allow-Credentials", true);

  res.setHeader("Content-type", "application/json");

  // Pass to next layer of middleware
  next();
});

app.get("/fin/:sana", (req, res) => {
  const word: string = req.params.sana;
  const response = getWord(word, false);
  res.send(response);
});
app.get("/eng/:sana", (req, res) => {
  const word: string = req.params.sana;
  const response = getWord(word, true);
  res.send(response);
});

app.post("/:finnish/:english", (req, res) => {
  const fin = req.params.finnish;
  const eng = req.params.english;
  try {
    setWord(fin, eng);
    res.send("ok");
  } catch (err) {
    res.send("error");
    console.log(err.message);
  }
});

function getWord(word: string, inEnglish: boolean): string {
  const path = "./sanakirja.txt";
  const content = fs.readFileSync(path, "utf-8");
  const asLines = content.split(/\r?\n/);
  if (inEnglish) {
    for (let i = 0; i < asLines.length; i++) {
      const splitWord = asLines[i].split(" ");
      if (splitWord[1] === word) {
        return splitWord[0];
      }
    }
  }
  for (let i = 0; i < asLines.length; i++) {
    const splitWord = asLines[i].split(" ");
    if (splitWord[0] === word) {
      return splitWord[1];
    }
  }
  return "";
}
function setWord(finnish: string, english: string): void {
  const path = "./sanakirja.txt";
  const content = fs.readFileSync(path, "utf-8");
  const line = finnish + " " + english;
  fs.writeFileSync("./sanakirja.txt", content + "\n" + line);
}
app.listen(port, async () => {
  console.log(`listening on port ${port}`);
});
