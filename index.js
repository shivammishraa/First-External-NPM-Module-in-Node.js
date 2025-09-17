const boxen = require('boxen');

const message = 'I am using my first external module!';
const title = 'Hurray!!!';

// Classic (default)
const classicBox = boxen(message, {
  title,
  padding: 1,
  margin: 1,
  borderStyle: 'classic',
  borderColor: 'green',
  backgroundColor: 'black'
});

// SingleDouble
const singleDoubleBox = boxen(message, {
  title,
  padding: 1,
  margin: 1,
  borderStyle: 'singleDouble',
  borderColor: 'cyan',
  backgroundColor: 'blue'
});

// Round
const roundBox = boxen(message, {
  title,
  padding: 1,
  margin: 1,
  borderStyle: 'round',
  borderColor: 'magenta',
  backgroundColor: 'yellow'
});

console.log(classicBox);
console.log(singleDoubleBox);
console.log(roundBox);
