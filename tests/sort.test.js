const { stableSort } = require('../src/utils/sort');
const assert = require('assert');

function testStableSort() {
  console.log('Running testStableSort...');

  const students = [
    { name: 'Alex', grade: 15 },
    { name: 'Devlin', grade: 15 },
    { name: 'Eagle', grade: 13 },
    { name: 'Sam', grade: 14 },
    { name: 'Jordan', grade: 15 },
  ];

  const sorted = stableSort(students, (a, b) => a.grade - b.grade);

  const expected = [
    { name: 'Eagle', grade: 13 },
    { name: 'Sam', grade: 14 },
    { name: 'Alex', grade: 15 },
    { name: 'Devlin', grade: 15 },
    { name: 'Jordan', grade: 15 },
  ];

  assert.deepStrictEqual(sorted, expected, 'Sort stability failed!');
  console.log('testStableSort passed!');
}

try {
  testStableSort();
} catch (error) {
  console.error('Test failed:', error.message);
  process.exit(1);
}
