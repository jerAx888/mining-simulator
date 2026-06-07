// Rock rarity definitions
export const ROCK_TYPES = {
  stone: {
    name: 'Stone',
    hp: 10,
    value: 5,
    color: '#8B8B8B',
    emissive: '#222222',
    spawnChance: 0.50,
    scale: [0.8, 0.8, 0.8],
  },
  copper: {
    name: 'Copper',
    hp: 20,
    value: 15,
    color: '#B87333',
    emissive: '#3D1F00',
    spawnChance: 0.25,
    scale: [0.9, 0.9, 0.9],
  },
  iron: {
    name: 'Iron',
    hp: 40,
    value: 50,
    color: '#A8A9AD',
    emissive: '#1a1a2e',
    spawnChance: 0.15,
    scale: [1.0, 1.0, 1.0],
  },
  gold: {
    name: 'Gold',
    hp: 80,
    value: 150,
    color: '#FFD700',
    emissive: '#7a5f00',
    spawnChance: 0.08,
    scale: [1.1, 1.1, 1.1],
  },
  diamond: {
    name: 'Diamond',
    hp: 150,
    value: 500,
    color: '#00FFFF',
    emissive: '#003333',
    spawnChance: 0.02,
    scale: [1.2, 1.2, 1.2],
  },
}

export const UPGRADE_DEFS = {
  miningPower: {
    name: 'Mining Power',
    levels: [
      { value: 1, label: 'Level 1', cost: 0 },
      { value: 2, label: 'Level 2', cost: 100 },
      { value: 4, label: 'Level 3', cost: 500 },
      { value: 8, label: 'Level 4', cost: 2000 },
    ],
  },
  backpack: {
    name: 'Backpack',
    levels: [
      { value: 20,  label: '20 slots',  cost: 0 },
      { value: 50,  label: '50 slots',  cost: 200 },
      { value: 100, label: '100 slots', cost: 1000 },
      { value: 250, label: '250 slots', cost: 3000 },
    ],
  },
}

export const WORLD_SIZE = 60
export const ROCK_COUNT = 60
export const ROCK_RESPAWN_TIME = 30000 // ms
export const SELL_ZONE_RADIUS = 6
export const SHOP_ZONE_RADIUS = 6
export const MINING_RANGE = 5

export function pickRockType() {
  const r = Math.random()
  let cumulative = 0
  for (const [key, def] of Object.entries(ROCK_TYPES)) {
    cumulative += def.spawnChance
    if (r < cumulative) return key
  }
  return 'stone'
}

export function generateRockPositions(count) {
  const positions = []
  const MIN_DIST_FROM_CENTER = 8
  for (let i = 0; i < count; i++) {
    let x, z
    do {
      x = (Math.random() - 0.5) * (WORLD_SIZE - 4)
      z = (Math.random() - 0.5) * (WORLD_SIZE - 4)
    } while (Math.sqrt(x * x + z * z) < MIN_DIST_FROM_CENTER)
    positions.push([x, 0, z])
  }
  return positions
}

export function generateTreePositions(count = 30) {
  const positions = []
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * (WORLD_SIZE - 2)
    const z = (Math.random() - 0.5) * (WORLD_SIZE - 2)
    if (Math.abs(x) > 4 || Math.abs(z) > 4) {
      positions.push([x, 0, z])
    }
  }
  return positions
}
