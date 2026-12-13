// 1)     Toteuta JavaScript-palvelinsovellus, joka tarjoaa REST-rajapinnan kautta tiedon urheilijoista

//     Suunnittele ja toteuta express.js-kirjaston avulla REST-rajapinta ,
//         toteuta datan haku,lisäys, poisto ja päivitys mariadb-tietokantaan
//     Tietokannassa oltava:
//         Nimet (etunimi, sukunimi, kutsumanimi),
//         Syntymävuosi (Date)
//         Paino (number)
//         www-linkki kuvaan,
//         Laji
//         Saavutukset
//     Backendin arvosteluun vaikuttaa se miten olet onnistunut käyttämään mallin mukaista arkkitehtuuria.

//  (5 pistettä)

// 2)     Toteuta React:lla käyttöliittymä, jonka avulla voit lukea sekä lisätä, päivittää ja poistaa urheilijoita tietokantaan käyttäen vaiheen 1 backendiä.
// Yritä käyttää arkkitehtuurina ContextAPI:ia sovellettuna funktionaalisiin komponentteihin - samalla mallilla kuin aikaisemmassa harjoituksessa. (5 pistettä)

// 3)     Ota Bootstrap (tai esim. Tailwind CSS) käyttöön käyttöliittymässä. Tyyli on vapaa ts. saat itse valita tarkemmin tyylin. (2 pistettä)

// Urheilijoiden tietojen lähteinä voi käyttää mm. https://fi.wikipedia.org/

// 4)     Kirjoita kehittäjäblogiisi tämän harjoitustehtävän vaiheiden toteutuksista ja linkitä siihen myös github -repository (lähdekoodit)

// Huom! Palauta myös tietokannan luontiskripti - helpottaa tehtävän ratkaisun tarkastamista.

require("dotenv").config({
  debug: true,
  path: `./src/Tehtävä 8/.env`,
}); // ALLOWS ENVIRONMENT VARIABLES TO BE SET ON PROCESS.ENV SHOULD BE AT TOP

const express = require("express");
const Athlete = require("./models/athlete");
const app = express();

// Middleware
app.use(express.json()); // parse json bodies in the request object

app.use(function (req, res, next) {
  // Website you wish to allow to connect
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");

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

// Redirect requests to endpointa
app.use("/athletes", require("./routes/athleteRoutes"));
app.use("/accolades", require("./routes/accoladeRoutes"));

// Global Error Handler. IMPORTANT function params MUST start with err
app.use((err, req, res, next) => {
  console.log(err.stack);
  console.log(err.name);
  console.log(err.code);

  res.status(500).json({
    message: "Something went really wrong",
  });
});

// Listen on pc port
const PORT = process.env.SERVER_PORT;
app.listen(PORT, async () => {
  console.log(`Server running on PORT ${PORT}`);
});
