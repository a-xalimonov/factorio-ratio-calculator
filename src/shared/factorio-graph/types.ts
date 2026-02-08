import type { Graph } from "../graph";
import type { FactorioData, ItemNode, RecipeConnection } from "../types";

export interface FactorioGraph extends Graph<ItemNode, RecipeConnection> {
    data: FactorioData;
}
