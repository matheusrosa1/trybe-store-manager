const snakeize = require('snakeize');

const getArrayFormattedColumnNames = (objects) => Object.keys(snakeize(objects[0])).join(',');

const getArrayFormattedPlaceholders = (objects) =>
  objects.map(() => `(${Object.keys(snakeize(objects[0])).map(() => '?').join(',')})`).join(',');

const getArrayFormattedUpdateColumns = (objects) =>
  Object.keys(snakeize(objects[0])).map((key) => `${key} = ?`).join(',');

module.exports = {
  getArrayFormattedColumnNames,
  getArrayFormattedPlaceholders,
  getArrayFormattedUpdateColumns,
};