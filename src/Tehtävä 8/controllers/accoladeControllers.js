const Accolade = require("../models/accolade.js");

exports.getbyid = async (req, res, next) => {
  try {
    const id = req.params.id;
    const [accolade, _] = await Accolade.readbyid(id);
    res.status(200).json({ accolade });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
exports.getbyathleteid = async (req, res, next) => {
  try {
    const id = req.params.athleteid;
    const accolades = await Accolade.readbyatheleteid(id);
    res.status(200).json({ accolades });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    let { id, rank, description, date, athleteid } = req.body;
    let accolade = new Accolade(id, rank, description, date, athleteid);
    await accolade.save();
    res.status(201).json({ message: "Accolade created" });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
exports.update = async (req, res, next) => {
  try {
    let { accolade_id, rank, description, date, athlete_id } = req.body;
    let accolade = new Accolade(
      accolade_id,
      rank,
      description,
      date,
      athlete_id,
    );
    await accolade.update(accolade_id);
    res.status(201).json({ message: "Accolade updated" });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
exports.deletebyid = async (req, res, next) => {
  try {
    let id = Number(req.params.id);
    await Accolade.deletebyid(id);
    res.status(200).json({ message: `Accolade with id ${id} was deleted` });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
exports.deletebyathleteid = async (req, res, next) => {
  try {
    let id = Number(req.params.athleteid);
    await Accolade.deletebyathleteid(id);
    res
      .status(200)
      .json({ message: `Accolades from  Athlete with id ${id} were deleted` });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
