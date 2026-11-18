const Athlete = require("../models/athlete.js");

exports.getbyid = async (req, res, next) => {
  try {
    const id = req.params.id;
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
    let {
      id,
      firstname,
      surname,
      callname,
      birthday,
      linktophoto,
      sport,
      accolades,
    } = req.body;
    let athlete = new Athlete(
      id,
      firstname,
      surname,
      callname,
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
    let id = Number(req.params.id);
    await Athlete.delete(id);
    res.status(200).json({ message: `Athlete with id ${id} was deleted` });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
