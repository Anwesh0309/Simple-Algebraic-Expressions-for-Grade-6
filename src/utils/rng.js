// Seeded PRNG using Mulberry32 algorithm
export function createRNG(seed = Date.now()) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getRandomInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function getRandomItem(rng, array) {
  return array[Math.floor(rng() * array.length)];
}

export function shuffleArray(rng, array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
