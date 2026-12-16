const Accolade = require(`./accolade.js`);
const db = require(`../config/db.js`);
const dateTimeParser = require("../config/dateTimeParser.js");
require("dotenv").config();
class Athlete {
  constructor(
    athlete_id,
    firstname,
    surname,
    callname,
    weight,
    birthday,
    linktophoto,
    sport,
    accolades,
  ) {
    this.athlete_id = athlete_id;
    this.firstname = firstname;
    this.surname = surname;
    this.callname = callname;
    this.weight = weight;
    this.birthday = dateTimeParser(birthday);
    this.linktophoto = linktophoto;
    this.sport = sport;
    //empty array of accolades intrepeted as no accoaldes, undefined intrepeted as dont touch accolades
    this.accolades = accolades;
  }

  //saves instance of athlete to mariadb with INSERT statement
  async save() {
    const sql = `INSERT INTO athlete(firstname, surname, callname, weight, birthday, linktophoto, sport) VALUES(?,?,?,?,?,?,?)`;

    const [newAthlete, _] = await db.execute(sql, [
      this.firstname,
      this.surname,
      this.callname,
      this.weight,
      this.birthday,
      this.linktophoto,
      this.sport,
    ]);

    if (this.accolades !== undefined) {
      //add each accolade in accolades array to accolade table
      this.accolades.forEach(async (element) => {
        const newAccolade = new Accolade(
          element.accolade_id,
          element.rank,
          element.description,
          element.date,
          newAthlete.insertId,
        );
        await newAccolade.save();
      });
    }
    return newAthlete;
  }
  //updates instance of athlete to it's current values to mariadb with UPDATE statement
  //accolades being an empty array is intrepeted as delete all existing accolades, undefined is intrepeted as do nothing
  async update(athlete_id) {
    const sql = `UPDATE athlete SET 
firstname=?,
surname=?,
callname =?,
weight= ?,
birthday=?,
linktophoto=?,
sport=?
 WHERE athlete_id = ?`;
    const [updatedAthlete, _] = await db.execute(sql, [
      this.firstname,
      this.surname,
      this.callname,
      this.weight,
      dateTimeParser(this.birthday),
      this.linktophoto,
      this.sport,
      athlete_id,
    ]);
    if (this.accolades !== undefined) {
      //empty athlete's accolades
      await Accolade.deletebyathleteid(athlete_id);
      //add new ones
      this.accolades.forEach(async (element) => {
        const newAccolade = new Accolade(
          element.accolade_id,
          element.rank,
          element.description,
          element.date,
          athlete_id,
        );
        await newAccolade.save();
      });
    }
    return updatedAthlete;
  }
  //returns athelete with given id from mariadb using SELECT statement
  static async readbyid(id) {
    const sql = `SELECT * FROM athlete WHERE athlete_id = ?`;
    let [athlete, _] = await db.execute(sql, [id]);
    //no athlete found if lenght = 0, return empty array
    if (athlete.length === 0) {
      return [];
    }
    //get athletes accolades and add them to athlete

    const accolades = await Accolade.readbyatheleteid(id);

    athlete[0].accolades = accolades;
    return athlete;
  }

  //returns all athelete from mariadb using SELECT statement
  static async readall() {
    const sql = `SELECT * FROM athlete `;
    const [response, _] = await db.execute(sql);
    let athletes = [];
    const length = response.length;

    for (var i = 0; i < length; i++) {
      let ath = response[i];
      const accolades = await Accolade.readbyatheleteid(ath.athlete_id);
      ath.accolades = accolades;
      athletes[i] = ath;
    }
    console.log(athletes);
    return athletes;
  }
  //deletes athlete with given id from mariadb using DELETE statement
  //accolades cascade on delete
  static async delete(athlete_id) {
    const sql = `DELETE FROM athlete WHERE athlete_id = ?`;
    const [response, _] = await db.execute(sql, [athlete_id]);
    return response;
  }
}
module.exports = Athlete;
