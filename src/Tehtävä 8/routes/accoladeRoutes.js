const express = require("express");

const accoladeControllers = require("../controllers/accoladeControllers");

const router = express.Router();

// router
//   .route("/")
//   .get(accoladeControllers.get)
//   .post(accoladeControllers.createNewPost);

router.route("/:id").get(accoladeControllers.getbyid);
router.route("/byathlete/:athleteid").get(accoladeControllers.getbyathleteid);

router.route("/update").put(accoladeControllers.update);

router.route("/:id").delete(accoladeControllers.deletebyid);
router
  .route("/byathlete/:athleteid")
  .delete(accoladeControllers.deletebyathleteid);

module.exports = router;
