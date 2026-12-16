const Athlete = require("../models/athlete.js");

exports.getbyid = async (req, res, next) => {
  try {
    const id = req.params.athlete_id;
    const athlete = await Athlete.readbyid(id);
    res.status(200).json(athlete);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
exports.getall = async (req, res, next) => {
  try {
    const athletes = await Athlete.readall();

    res.status(200).json(athletes);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    console.log(req.body);

    let {
      firstname,
      surname,
      callname,
      weight,
      birthday,
      linktophoto,
      sport,
      accolades,
    } = req.body;
    let athlete = new Athlete(
      0,
      firstname,
      surname,
      callname,
      weight,
      birthday,
      linktophoto,
      sport,
      accolades,
    );
    await athlete.save();
    res.status(201).json({ message: "Athlete created" });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
exports.update = async (req, res, next) => {
  try {
    let {
      athlete_id,
      firstname,
      surname,
      callname,
      weight,
      birthday,
      linktophoto,
      sport,
      accolades,
    } = req.body;
    let athlete = new Athlete(
      athlete_id,
      firstname,
      surname,
      callname,
      weight,
      birthday,
      linktophoto,
      sport,
      accolades,
    );
    await athlete.update(athlete_id);
    res.status(201).json({ message: "Athlete updated" });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
exports.deletebyid = async (req, res, next) => {
  try {
    console.log("req.params.athlete_id", req.params.athlete_id);
    let id = Number(req.params.athlete_id);
    console.log("id", id);
    await Athlete.delete(id);
    res.status(200).json({ message: `Athlete with id ${id} was deleted` });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
