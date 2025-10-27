import { Player, Computer } from '../src/player.js';
import { Gameboard } from '../src/gameboard.js';

test('Player attack calls opponent receiveAttack', () => {
  const p1 = Player('P1');
  const p2 = Player('P2');

  p2.board.placeShip(1, [0,0], 'horizontal');
  const res = p1.attack(p2.board, [0,0]);
  expect(res.result).toBe('hit');
});

test('Computer randomMove does a legal move', () => {
  const comp = Computer();
  const human = Player('human');
  // place a ship to ensure some hits possible
  human.board.placeShip(2, [0,0], 'horizontal');

  const first = comp.randomMove(human.board);
  expect(first.result.result === 'hit' || first.result.result === 'miss').toBeTruthy();

  // Next randomMove should not repeat same coordinate (since receiveAttack returns duplicate, randomMove retries until non-duplicate)
  const second = comp.randomMove(human.board);
  expect(second.result.result === 'hit' || second.result.result === 'miss').toBeTruthy();
});
