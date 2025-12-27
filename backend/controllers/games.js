const { getAllGames } = require("../models/games");
const AppError = require("../utils/appError");

exports.getAllGames = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { search } = req.query;

    if (isNaN(page) || isNaN(limit)) {
      throw new AppError("Page and limit must be numbers", 400);
    }

    const { games, totalCount } = await getAllGames({
      limit,
      offset,
      search,
    });

    const totalPages = Math.ceil(totalCount / limit);

    const host = req.protocol + "://" + req.get("host"); // this gives http://localhost:3005
    const gamesWithFullImage = games.map((game) => ({
      ...game,
      image: game.image ? `${host}/images/${game.image}` : null,
    }));

    res.status(200).json({
      status: "success",
      data: gamesWithFullImage,
      pagination: {
        totalItems: totalCount,
        totalPages,
        currentPage: page,
        perPage: limit,
      },
    });
  } catch (error) {
    next(error);
  }
};
