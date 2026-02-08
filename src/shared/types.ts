import type { NodeBase } from "@xyflow/system"

export type FactorioItemDto = {
  id: string,
  icon: string,
  subgroup: string,
  order: string,
}

export type FactorioRecipeDto = {
  id: string,
  time: number,
  input: { itemId: string, amount: number }[],
  output: { itemId: string, amount: number }[],
  category: string
}

export type FactorioItem = {
  id: string,
  name: string,
  icon: string,
  subgroup: string,
  order: string,
}

export type FactorioRecipe = {
  id: string,
  time: number,
  input: Record<string, number>,
  output: Record<string, number>,
  category: string
}

export type FactorioCrafter = {
  id: string,
  categories: string[],
  speed: number
}

export type FactorioData = {
  items: Record<string, FactorioItem>,
  recipes: FactorioRecipe[],
  crafters: FactorioCrafter[]
}

export type ItemNode = {
  item: FactorioItem,
  recipeI: number,
  recipes: FactorioRecipe[],
  crafterI: number,
  crafters: FactorioCrafter[]
};

export type RecipeConnection = {
  input: number,
  output: number,
  ratio: number
};

export type RecipeNodeData = ItemNode & {
  childItems: string[],
  onRecipeSelect: (recipeI: number) => void,
  onCrafterSelect: (crafterI: number) => void;
  onInputExpand: (itemId: string) => void;
  onCardClose: () => void;
};

export type RecipeNodeType = NodeBase<RecipeNodeData, 'recipeNode'>;