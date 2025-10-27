// Ship factory
export function Ship(length) {
  if (length <= 0) throw new Error('Invalid length');
  const hits = new Array(length).fill(false);

  function hit(positionIndex) {
    if (positionIndex < 0 || positionIndex >= length) {
      throw new Error('Invalid position for hit');
    }
    hits[positionIndex] = true;
  }

  function isSunk() {
    return hits.every(Boolean);
  }

  function getHits() {
    return hits.slice();
  }

  return {
    length,
    hit,
    isSunk,
    getHits,
  };
}
