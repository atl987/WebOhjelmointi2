// require("dotenv").config();
// const mysql = require("mysql2");

// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   database: process.env.DB_NAME,
//   password: process.env.DB_PASSWORD,
// });

// module.exports = pool.promise();
require("dotenv").config();
const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "athleteuser",
  database: "athleteapp",
  password: "bananas",
});

module.exports = pool.promise();
