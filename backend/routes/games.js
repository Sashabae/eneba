const express = require("express");

const { getAllGames } = require("../controllers/games");

const validate = require("../middlewares/validate");
const validatePagination = require("../validators/pagination");

const router = express.Router();

router.route("/").get(validatePagination, validate, getAllGames);

module.exports = router;
