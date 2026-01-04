const { sql } = require("../db");

exports.getAllGames = async ({ limit = 10, offset = 0, search = "" } = {}) => {
  limit = Number(limit) || 10;
  offset = Number(offset) || 0;
  if (limit < 1) limit = 1;
  if (limit > 100) limit = 100; // safety cap

  const qSearch = `%${search}%`;

  // Total count
  const totalRows = await sql`
    SELECT COUNT(*)::int AS total_count
    FROM games
    WHERE ${search ? sql`name ILIKE ${qSearch}` : sql`TRUE`}
  `;
  const totalCount = totalRows[0]?.total_count || 0;

  // Paginated rows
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
      app
    FROM games
    WHERE ${search ? sql`name ILIKE ${qSearch}` : sql`TRUE`}
    ORDER BY id
    LIMIT ${limit}
    OFFSET ${offset}
  `;

  return { games: rows, totalCount };
};
