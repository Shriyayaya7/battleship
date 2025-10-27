import { Gameboard } from './gameboard.js';

export function Player(name = 'Player') {
  const board = Gameboard(10);

  function attack(opponentBoard, coord) {
    // sends attack to opponent gameboard
    return opponentBoard.receiveAttack(coord);
  }

  return {
    name,
    board,
    attack,
  };
}

export function Computer(name = 'Computer') {
  const player = Player(name);

  // random move generator that never repeats
  function randomMove(opponentBoard) {
    const size = opponentBoard.size;
    // gather tried shots from opponent board? opponentBoard tracks receivedShots internally but not exposed.
    // Instead we attempt until we find a coordinate not already shot using opponentBoard.hasShipAt? 
    // We'll rely on receiveAttack duplicate return to detect duplicates.
    while (true) {
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);
      const result = player.attack(opponentBoard, [r, c]);
      if (result.result !== 'duplicate') {
        return { coord: [r, c], result };
      }
      // else loop again
    }
  }

  return {
    ...player,
    randomMove,
  };
}
