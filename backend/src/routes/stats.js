const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

let statsCache = null;
let watcher = null;

function calculateStats(items) {
  return {
    total: items.length,
    averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length
  };
}

function invalidateCache() {
  statsCache = null;
}

if (!watcher) {
  watcher = fs.watch(DATA_PATH, () => {
    invalidateCache();
  });
}

router.get('/', (req, res, next) => {
  if (statsCache) {
    return res.json(statsCache);
  }

  fs.readFile(DATA_PATH, 'utf-8', (err, raw) => {
    if (err) return next(err);

    const items = JSON.parse(raw);
    statsCache = calculateStats(items);
    res.json(statsCache);
  });
});

module.exports = router;