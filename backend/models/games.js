const { sql } = require("../db");

exports.getAllGames = async ({ limit = 10, offset = 0, search = "" } = {}) => {
  limit = Number(limit) || 10;
  offset = Number(offset) || 0;
  if (limit < 1) limit = 1;
  if (limit > 100) limit = 100; // safety cap

  const qSearch = `%${search}%`;

  const rows = await sql`
    SELECT
      id,
      name,
      place,
      starter_price,
      discounted_price,
      cashback,
      favorites_count,
      image,
      app,
      COUNT(*) OVER()::int AS total_count
    FROM games
    WHERE ${search} = '' OR name ILIKE ${qSearch}
    ORDER BY id
    LIMIT ${limit}
    OFFSET ${offset}
  `;

  const total = rows.length ? rows[0].total_count : 0;

  const games = rows.map(({ total_count, ...rest }) => rest);

  return { games, total };
};
