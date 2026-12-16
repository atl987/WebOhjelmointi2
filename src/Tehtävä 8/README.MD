käyttääksesi ohjelmaa, käynnistä palvelin "Tehtävä 8"-kansiossa komennolla
npm start
ja web-käyttöliityymä athlete-app kansiossa komennolla
npm run dev

Toimiakseen Kansioon "Tehtävä 8" täytyy lisätä .env tiedosto seuraavilla arvoilla:

NODE_ENV=development
DB_PORT=3006
DB_HOST=localhost
DB_USER=athleteuser
DB_NAME=athlete-app
DB_PASSWORD=bananas
URL=http://localhost:
FRONT_PORT=5137
SERVER_PORT=3000

Löytyy myös .env.template tiedostosta. Muuta esim. tietokannaN DB_PORT arvoa tarvittaessa.
Koska selaimella ei voi käyttää .env tiedostoja, lisää muuttuvat tiedot myös athlete-app/src/constants.js tiedostoon.
