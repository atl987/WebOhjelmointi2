const db = require(`../config/db.js`);
const dateTimeParser = require("../config/dateTimeParser.js");
require("dotenv").config();
class Accolade {
  constructor(accolade_id, rank, description, date, athlete_id) {
    this.accolade_id = accolade_id;
    this.description = description;
    this.rank = rank;
    this.date = dateTimeParser(date);
    this.athlete_id = athlete_id;
  }
  //saves instance of accolade to mariadb with INSERT statement
  async save() {
    const sql = `INSERT INTO accolades(rank, description, date, athlete_id) VALUES(?, ?, ?, ?)`;
    const [newAthlete, _] = await db.execute(sql, [
      this.rank,
      this.description,
      this.date,
      this.athlete_id,
    ]);
    return newAthlete;
  }
  //updates instance of accolade to it's current values to mariadb with UPDATE statement
  async update(accolade_id) {
    const sql = `UPDATE accolades SET 
rank = ?,
 description = ?,
 date = ?,
athlete_id = ?
 WHERE accolade_id = ?`;
    let [updatedAccolade, _] = await db.execute(sql, [
      this.rank,
      this.description,
      this.date,
      this.athlete_id,
      accolade_id,
    ]);
    return updatedAccolade;
  }
  //returns accolade with given id from mariadb using SELECT statement
  static async readbyid(accolade_id) {
    const sql = `SELECT * FROM accolades WHERE accolade_id = ?`;
    const response = await db.execute(sql, [accolade_id]);

    return response;
  }
  //returns accolades with given athlete_id from mariadb using SELECT statement
  static async readbyatheleteid(athlete_id) {
    const sql = `SELECT * FROM accolades WHERE athlete_id =?`;
    const [response, _] = await db.execute(sql, [athlete_id]);

    return response;
  }
  //deletes accolade with given id to mariadb using DELETE statement
  static async deletebyid(accolade_id) {
    const sql = `DELETE FROM accolades WHERE accolade_id = ?`;
    const response = await db.execute(sql, [accolade_id]);
    return response;
  }
  //deletes accolades with given athlete_id to mariadb using DELETE statement
  static async deletebyathleteid(athlete_id) {
    const sql = `DELETE FROM accolades WHERE athlete_id = ?`;
    const response = await db.execute(sql, [athlete_id]);
    return response;
  }
}
module.exports = Accolade;
