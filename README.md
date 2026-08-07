# Stable Sort Utility

This repository provides a utility to ensure stable sorting in JavaScript environments where `Array.prototype.sort()` might be unstable (pre-ES2019).

Reference: [MDN Browser Compatibility for Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort#browser_compatibility)

## Usage

```javascript
const { stableSort } = require('./src/utils/sort');

const items = [
  { name: 'Alex', grade: 15 },
  { name: 'Devlin', grade: 15 },
  { name: 'Eagle', grade: 13 },
  { name: 'Sam', grade: 14 },
];

const sorted = stableSort(items, (a, b) => a.grade - b.grade);
// Elements with the same grade will maintain their relative order.
```

## Running Tests

```bash
node tests/sort.test.js
```
