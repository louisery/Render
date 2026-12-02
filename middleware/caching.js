var client = require("../redis.js");
async function cache(req, res, next) {
  const data = await client.get(req.originalUrl);
  if (data !== null) {
    res.render("hotels", {
      hotels: JSON.parse(data),
      user: req.user ?? null,
      username: req.user?.username,
    });
  } else {
    next();
  }
}

module.exports = cache;
