import { CRAFTERS_LIST, type FactorioCrafter, type FactorioData, type FactorioItem, type FactorioItemDto, type FactorioRecipe, type FactorioRecipeDto } from '../shared';

async function loadFactorioItems(): Promise<FactorioItemDto[]> {
  return import('../assets/factorio-items.json').then((result) => result.default);
}

async function loadFactorioRecipes(): Promise<FactorioRecipeDto[]> {
  return import('../assets/factorio-recipes.json').then((result) => result.default);
}

async function loadFactorioLocalization(lang: string): Promise<Record<string, string>> {
  return import(`../assets/localization-${lang}.json`).then((result) => result.default);
}

function parseRecipesData(recipes: FactorioRecipeDto[]): FactorioRecipe[] {
  return recipes.map((recipe) => ({
    ...recipe,
    input: Object.fromEntries(recipe.input.map(({ itemId, amount }) => ([itemId, amount]))),
    output: Object.fromEntries(recipe.output.map(({ itemId, amount }) => ([itemId, amount])))
  }));
}

function parseItemsData(items: FactorioItemDto[], localization: Record<string, string>): Record<string, FactorioItem> {
  return Object.fromEntries(items
    // .sort((item1, item2) => item1.subgroup.localeCompare(item2.subgroup))
    .map((item) => {
      return [item.id, { ...item, name: localization[item.id] ?? item.id }]
    })
  );
}

export async function getFactorioData(lang = 'ru'): Promise<FactorioData> {
  return Promise.all([
    loadFactorioItems(),
    loadFactorioRecipes(),
    loadFactorioLocalization(lang)
  ]).then(([items, recipes, localization]) => {
    return {
      items: parseItemsData(items, localization),
      recipes: parseRecipesData(recipes),
      crafters: CRAFTERS_LIST
    }
  });
}

export function getRecipesOfItem(data: FactorioData, itemId: string): FactorioRecipe[] {
  return data.recipes.filter((recipe) => Boolean(recipe.output[itemId]))
}

export function getCraftersOfRecipe(data: FactorioData, recipeId: string): FactorioCrafter[] {
  const recipe = data.recipes.find((recipe) => recipe.id === recipeId);
  if (!recipe) return [];
  return data.crafters.filter((crafter) => crafter.categories.includes(recipe.category));
}