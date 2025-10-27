import { Ship } from './ship.js';

// Gameboard factory
export function Gameboard(size = 10) {
  // board mapping: key "r,c" -> { ship, index } where index is segment index on ship
  const shipPositions = new Map();
  const ships = [];
  const missedAttacks = [];
  const receivedShots = new Set(); // to prevent duplicate shots

  // helper to stringify coords
  const key = (r, c) => `${r},${c}`;

  // Place a ship at start coordinate [r,c] with orientation 'horizontal' or 'vertical'
  function placeShip(length, start, orientation = 'horizontal') {
    const [r, c] = start;
    const ship = Ship(length);

    const positions = [];
    for (let i = 0; i < length; i++) {
      const rr = orientation === 'horizontal' ? r : r + i;
      const cc = orientation === 'horizontal' ? c + i : c;

      // bounds check
      if (rr < 0 || rr >= size || cc < 0 || cc >= size) {
        throw new Error('Ship placement out of bounds');
      }

      const posKey = key(rr, cc);
      if (shipPositions.has(posKey)) {
        throw new Error('Ship placement overlaps another ship');
      }
      positions.push([rr, cc]);
    }

    // after validation, assign positions
    positions.forEach((pos, idx) => {
      shipPositions.set(key(pos[0], pos[1]), { ship, index: idx });
    });

    ships.push(ship);
    return ship;
  }

  // receive attack at coordinate [r,c]
  function receiveAttack(coord) {
    const [r, c] = coord;
    const posKey = key(r, c);

    // prevent duplicate shots
    if (receivedShots.has(posKey)) {
      return { result: 'duplicate' };
    }

    receivedShots.add(posKey);

    const target = shipPositions.get(posKey);
    if (target) {
      // hit ship at its specific segment index
      target.ship.hit(target.index);
      return { result: 'hit', ship: target.ship };
    } else {
      missedAttacks.push([r, c]);
      return { result: 'miss' };
    }
  }

  function getMissedAttacks() {
    return missedAttacks.slice();
  }

  function allShipsSunk() {
    return ships.length > 0 && ships.every((s) => s.isSunk());
  }

  function getShips() {
    return ships.slice();
  }

  function hasShipAt(coord) {
    return shipPositions.has(key(coord[0], coord[1]));
  }

  function reset() {
    shipPositions.clear();
    ships.length = 0;
    missedAttacks.length = 0;
    receivedShots.clear();
  }

  return {
    placeShip,
    receiveAttack,
    getMissedAttacks,
    allShipsSunk,
    getShips,
    hasShipAt,
    reset,
    size,
  };
}
