const express = require("express");

const athleteControllers = require("../controllers/athleteControllers.js");

const router = express.Router();

router
  .route("/")
  .get(athleteControllers.getall)
  .post(athleteControllers.create);

router.route("/:id").get(athleteControllers.getbyid);

router.route("/update").put(athleteControllers.update);

router.route("/:athlete_id").delete(athleteControllers.deletebyid);

module.exports = router;
