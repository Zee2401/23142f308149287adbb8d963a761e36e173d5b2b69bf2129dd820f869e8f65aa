/**
 * Performs a stable sort on an array using a comparator.
 *
 * Prior to ES2019, Array.prototype.sort was not guaranteed to be stable.
 * This utility ensures stability by using the original index as a tie-breaker.
 *
 * @param {Array} array - The array to sort.
 * @param {Function} comparator - A function that defines the sort order.
 * @returns {Array} A new, sorted array.
 */
function stableSort(array, comparator) {
  return array
    .map((value, index) => [value, index])
    .sort((a, b) => {
      const order = comparator(a[0], b[0]);
      if (order !== 0) {
        return order;
      }
      return a[1] - b[1];
    })
    .map((item) => item[0]);
}

module.exports = { stableSort };
