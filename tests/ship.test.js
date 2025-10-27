import { Ship } from '../src/ship.js';

test('Ship registers hits and isSunk returns false until all hits', () => {
  const ship = Ship(3);
  expect(ship.isSunk()).toBe(false);

  ship.hit(0);
  expect(ship.isSunk()).toBe(false);

  ship.hit(1);
  expect(ship.isSunk()).toBe(false);

  ship.hit(2);
  expect(ship.isSunk()).toBe(true);
});

test('Ship.getHits returns correct hit array', () => {
  const s = Ship(2);
  s.hit(1);
  expect(s.getHits()).toEqual([false, true]);
});

test('invalid hit index throws', () => {
  const s = Ship(2);
  expect(() => s.hit(5)).toThrow();
});
