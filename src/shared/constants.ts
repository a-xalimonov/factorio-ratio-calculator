export const ITEM_GROUPS = [
  {
    name: 'logistics',
    icon: "logistics.png",
    subgroups: [
      'storage',
      'belt',
      'inserter',
      'energy-pipe-distribution',
      'train-transport',
      'transport',
      'logistic-network',
      'circuit-network',
      'terrain'
    ]
  },
  {
    name: 'production',
    icon: "production.png",
    subgroups: [
      'tool',
      'energy',
      'extraction-machine',
      'smelting-machine',
      'production-machine',
      'module',
      'space-related'
    ]
  },
  {
    name: 'intermediate-products',
    icon: "intermediate-products.png",
    subgroups: [
      'fluid', // Добавлено вместо fluid-recipes
      'fluid-recipes',
      'raw-resource',
      'raw-material',
      'barrel',
      'fill-barrel',
      'empty-barrel',
      'intermediate-product',
      'intermediate-recipe',
      'uranium-processing',
      'science-pack',
      'internal-process'
    ]
  },
  {
    name: 'combat',
    icon: "military.png",
    subgroups: [
      'gun',
      'ammo',
      'capsule',
      'armor',
      'equipment',
      'utility-equipment',
      'military-equipment',
      'defensive-structure',
      'turret',
      'ammo-category',
    ]
  }
];

export const CRAFTERS_LIST = [
    // {
    //     id: 'character',
    //     categories: ['crafting'],
    //     speed: 1
    // },
    {
        id: 'stone-furnace',
        categories: ['smelting'],
        speed: 1
    },
    {
        id: 'steel-furnace',
        categories: ['smelting'],
        speed: 2
    },
    {
        id: 'electric-furnace',
        categories: ['smelting'],
        speed: 2
    },
    {
        id: 'assembling-machine-1',
        categories: ['crafting', 'advanced-crafting'],
        speed: 0.5
    },
    {
        id: 'assembling-machine-2',
        categories: ['crafting', 'advanced-crafting', 'crafting-with-fluid'],
        speed: 0.75
    },
    {
        id: 'assembling-machine-3',
        categories: ['crafting', 'advanced-crafting', 'crafting-with-fluid'],
        speed: 1.25
    },
    {
        id: 'rocket-silo',
        categories: ['rocket-building'],
        speed: 1
    },
    {
        id: 'oil-refinery',
        categories: ['oil-processing'],
        speed: 1
    },
    {
        id: 'chemical-plant',
        categories: ['chemistry'],
        speed: 1
    },
    {
        id: 'centrifuge',
        categories: ['centrifuging'],
        speed: 1
    }
];
