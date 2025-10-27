import { Gameboard } from '../src/gameboard.js';

test('Place ship and check positions occupied', () => {
  const gb = Gameboard(5);
  const ship = gb.placeShip(3, [0, 0], 'horizontal');
  expect(gb.hasShipAt([0,0])).toBe(true);
  expect(gb.hasShipAt([0,1])).toBe(true);
  expect(gb.hasShipAt([0,2])).toBe(true);
  expect(gb.hasShipAt([0,3])).toBe(false);
});

test('placing a ship out of bounds throws', () => {
  const gb = Gameboard(3);
  expect(() => gb.placeShip(3, [2, 1], 'vertical')).toThrow();
});

test('place overlapping ships throws', () => {
  const gb = Gameboard();
  gb.placeShip(3, [1,1], 'horizontal');
  expect(() => gb.placeShip(2, [1,2], 'vertical')).toThrow();
});

test('receiveAttack hits and misses recorded', () => {
  const gb = Gameboard();
  const ship = gb.placeShip(2, [0,0], 'horizontal');

  const miss = gb.receiveAttack([5,5]);
  expect(miss.result).toBe('miss');
  expect(gb.getMissedAttacks()).toContainEqual([5,5]);

  const hit = gb.receiveAttack([0,0]);
  expect(hit.result).toBe('hit');
  expect(ship.isSunk()).toBe(false);

  gb.receiveAttack([0,1]);
  expect(ship.isSunk()).toBe(true);
});

test('duplicate attacks return duplicate', () => {
  const gb = Gameboard();
  gb.placeShip(1, [0,0], 'horizontal');

  const r1 = gb.receiveAttack([2,2]);
  expect(r1.result).toBe('miss');

  const r2 = gb.receiveAttack([2,2]);
  expect(r2.result).toBe('duplicate');
});

test('allShipsSunk returns true only when all sunk', () => {
  const gb = Gameboard();
  const s1 = gb.placeShip(1, [0,0], 'horizontal');
  const s2 = gb.placeShip(2, [1,0], 'horizontal');

  expect(gb.allShipsSunk()).toBe(false);
  gb.receiveAttack([0,0]); // sink s1
  expect(s1.isSunk()).toBe(true);
  expect(gb.allShipsSunk()).toBe(false);

  gb.receiveAttack([1,0]);
  gb.receiveAttack([1,1]);
  expect(s2.isSunk()).toBe(true);
  expect(gb.allShipsSunk()).toBe(true);
});
