/** Compatibility endpoint for old clients. No external API or credentials. */
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ live: false, locations: {} });
};
