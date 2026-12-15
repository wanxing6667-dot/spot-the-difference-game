// Screenshot staging behind ?shot=cover|garden|alpine|win. Each plan starts a
// real game and plays real finds through SpotGame.guess, so every frame is the
// game's own render mid-hunt: rings on found differences, several still
// hidden, and the counter showing how many remain.
export const SHOT_PLANS = {
  cover: {
    level: 0, finds: ['flag', 'sail', 'lamp'], timeLeft: 142,
    message: 'Nice eye! 5 differences still hiding…',
  },
  garden: {
    level: 1, finds: ['apple', 'can'], timeLeft: 118, hint: 'butterfly',
    message: 'Hint: something fluttery changed colour…',
  },
  alpine: {
    level: 2, finds: ['scarf', 'window', 'moon', 'sled'], timeLeft: 96,
    message: 'Halfway there — 4 to go under the aurora.',
  },
  win: {
    level: 3, finds: 'all', timeLeft: 74,
    message: 'Every last difference found!',
  },
};
