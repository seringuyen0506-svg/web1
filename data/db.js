const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const path = require('path');

const file = path.join(__dirname, 'products.json');
const adapter = new JSONFile(file);
const db = new Low(adapter);

module.exports = db;
