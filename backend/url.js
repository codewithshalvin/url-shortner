const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const BASE_URL =
  process.env.BASE_URL || `http://localhost:${PORT}`;

let urls = {};
let cache = {};

const CACHE_TIME = 5 * 60 * 1000;

// Create Short URL
app.post("/shorten", (req, res) => {
  const originalUrl = req.body.url;

  const shortId = Math.random().toString(36).substring(2, 8);

  urls[shortId] = originalUrl;

  res.json({
    shortUrl: `${BASE_URL}/${shortId}`,
  });
});

// Redirect
app.get("/:id", (req, res) => {
  const id = req.params.id;

  if (cache[id] && Date.now() - cache[id].time < CACHE_TIME) {
    console.log("Redirecting from cache...");
    return res.redirect(cache[id].url);
  }

  const originalUrl = urls[id];

  if (!originalUrl) {
    return res.status(404).json({
      message: "URL not found",
    });
  }

  cache[id] = {
    url: originalUrl,
    time: Date.now(),
  };

  console.log("Stored in cache");

  res.redirect(originalUrl);
});

app.listen(PORT, () => {
  console.log(`URL Shortener service running on port ${PORT}`);
});