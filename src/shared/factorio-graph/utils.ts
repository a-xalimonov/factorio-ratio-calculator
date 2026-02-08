import { getCraftersOfRecipe, getRecipesOfItem } from "../../services/RecipeService";
import { createGraph, deleteEdge, deleteVertex, getIncoming, setEdge, setIncoming, setOutgoing, setVertex } from "../graph";
import type { FactorioCrafter, FactorioData, ItemNode, RecipeConnection } from "../types";
import { euclideanAlgorithm } from "../utils";
import type { FactorioGraph } from "./types";

function createItemNode(graph: FactorioGraph, itemId: string): ItemNode {
  const item = graph.data.items[itemId];
  if (!item) throw new Error('Предмет не найден!');

  const recipes = getRecipesOfItem(graph.data, itemId);
  let crafters: FactorioCrafter[] = [];
  let recipeI = -1;
  let crafterI = -1;
  
  if (recipes.length) {
    recipeI = 0;
    crafters = getCraftersOfRecipe(graph.data, recipes[recipeI].id);
    if (crafters.length) {
      crafterI = 0;
    }
  }
  return { item, recipes, recipeI, crafters, crafterI };
};

function calculateRatio(output: ItemNode, input: ItemNode): RecipeConnection {  
  const inputRecipe = input.recipes[input.recipeI];
  const outputRecipe = output.recipes[output.recipeI];
  if (!inputRecipe || !outputRecipe) return { input: 0, output: 0, ratio: 0 };

  const inputAmount = inputRecipe.input[output.item.id];
  const outputAmount = outputRecipe.output[output.item.id];
  if (!inputAmount || !outputAmount) return { input: 0, output: 0, ratio: 0 };

  const inputCrafter = input.crafters[input.crafterI];
  const outputCrafter = output.crafters[output.crafterI];
  if (!inputCrafter || !outputCrafter) return { input: 0, output: 0, ratio: 0 };

  const inputTotal = inputCrafter.speed * inputAmount * outputRecipe.time;
  const outputTotal = outputCrafter.speed * outputAmount * inputRecipe.time;

  const intInput = 1e6 * Number(inputTotal.toPrecision(10));
  const intOutput = 1e6 * Number(outputTotal.toPrecision(10));
  
  const gcd = euclideanAlgorithm(intInput, intOutput);
  console.log(intInput, intOutput, gcd);
  
 return { input: intInput / gcd, output: intOutput / gcd, ratio: inputTotal / outputTotal };
};


export function calculateEdge(graph: FactorioGraph, from: string, to: string): FactorioGraph {
  const edgeData = calculateRatio(graph.vertices[from], graph.vertices[to]);
  return { data: graph.data, ...setEdge(graph, from, to, edgeData) };
}

export function createItemGraph(data: FactorioData): FactorioGraph {
  return { ...createGraph(), data };
};

export function addItemNode(graph: FactorioGraph, id: string, item: string): FactorioGraph {
  const itemNode = createItemNode(graph, item);
  return { ...graph, ...setVertex(graph, id, itemNode) };
};

export function addChildItemNode(graph: FactorioGraph, id: string, item: string, parent: string): FactorioGraph {
  const g1 = addItemNode(graph, id, item);
  const g2 = calculateEdge(g1, id, parent);
  return g2;
};

export function deleteItemNode(graph: FactorioGraph, item: string): FactorioGraph {
  return { data: graph.data, ...deleteVertex(graph, item) };
};

export function changeRecipe(graph: FactorioGraph, item: string, recipeI: number): FactorioGraph {
  const g1 = setVertex(graph, item, { ...graph.vertices[item], recipeI });
  const inputItems = Object.keys(g1.vertices[item].recipes[recipeI].input);
  
  const g2 = getIncoming(graph, item).reduce((g, from) => {
    if (inputItems.includes(from)) return g;
    return deleteEdge(g, from, item);
  }, g1);

  const g3 = setIncoming(g2, item, calculateRatio);
  const g4 = setOutgoing(g3, item, calculateRatio);
  return { data: graph.data, ...g4 };
};

export function changeCrafter(graph: FactorioGraph, item: string, crafterI: number): FactorioGraph {
  const g1 = setVertex(graph, item, { ...graph.vertices[item], crafterI });
  const g2 = setIncoming(g1, item, calculateRatio);
  const g3 = setOutgoing(g2, item, calculateRatio);
  return { data: graph.data, ...g3 };
}

export function connectNodes(graph: FactorioGraph, from: string, to: string): FactorioGraph {
  const fromItem = graph.vertices[from].item.id;
  const { recipes, recipeI } = graph.vertices[to];
  if (Object.keys(recipes[recipeI].input).includes(fromItem)) {
    return calculateEdge(graph, from, to);
  } else {
    return graph;
  }
}

export function collapseDescendants(graph: FactorioGraph, parent: string, child: string): FactorioGraph {
  if (Object.entries(graph.edges[child]).some(([to, data]) => to !== parent && Boolean(data))) {
    return { data: graph.data, ...deleteEdge(graph, child, parent)};
  } else {
    const g1 = getIncoming(graph, child)
      .reduce((g, childOfChild) => collapseDescendants(g, child, childOfChild), graph);
    return deleteItemNode(g1, child);
  }
}
