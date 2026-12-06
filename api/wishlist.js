// Vercel function: anonymous "I'll bring this" counts per wishlist item.
// GET  /api/wishlist?list=<key>              -> { counts: { <itemId>: n } }
// POST /api/wishlist { list, item, delta }   -> { item, count }   (delta is 1 or -1)
// Needs the DATABASE_URL environment variable (Neon Postgres). Schema: db/schema.sql
const { neon } = require("@neondatabase/serverless");
const WISHLISTS = require("../wishlist.js");

const sql = neon(process.env.DATABASE_URL);
const known = (list, item) => !!WISHLISTS[list] && (item === undefined || WISHLISTS[list].items.some(i => i.id === item));

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "GET") {
      const list = req.query.list;
      if (!known(list)) return res.status(404).json({ error: "unknown list" });
      const rows = await sql`select item, count from wishlist_counts where list = ${list}`;
      return res.status(200).json({ counts: Object.fromEntries(rows.map(r => [r.item, r.count])) });
    }
    if (req.method === "POST") {
      const { list, item, delta } = req.body || {};
      if (typeof item !== "string" || !known(list, item)) return res.status(404).json({ error: "unknown item" });
      if (delta !== 1 && delta !== -1) return res.status(400).json({ error: "delta must be 1 or -1" });
      const rows = await sql`
        insert into wishlist_counts (list, item, count) values (${list}, ${item}, ${Math.max(0, delta)})
        on conflict (list, item) do update set count = greatest(0, wishlist_counts.count + ${delta}), updated_at = now()
        returning count`;
      return res.status(200).json({ item, count: rows[0].count });
    }
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "method not allowed" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "database error" });
  }
};
