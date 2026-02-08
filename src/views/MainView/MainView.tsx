import '@xyflow/react/dist/style.css';
import { useCallback, useEffect, useState } from 'react';
import { ReactFlow, useEdgesState, useNodesState, type Edge } from '@xyflow/react';
import type { Connection, Viewport } from '@xyflow/system';
import { type RecipeNodeData, type RecipeNodeType, type FactorioData } from '../../shared';
import { addChildItemNode, addItemNode, changeCrafter, changeRecipe, collapseDescendants, connectNodes, createItemGraph, deleteItemNode, type FactorioGraph } from '../../shared/factorio-graph';
import { getIncoming } from '../../shared/graph';
import { ItemsTable } from '../../components/ItemsTable';
import { RecipeNode } from '../../components/RecipeNode';
import { getInitialNodePosition, idGenerator } from './configs';
import './MainView.css';

const initialItem = 'stone-furnace';
const nodeTypes = { recipeNode: RecipeNode }
let newId = idGenerator();

export function MainView({ factorioData }: { factorioData: FactorioData }) {

  const [dataGraph, setDataGraph] = useState<FactorioGraph>(
    addItemNode(createItemGraph(factorioData), newId(), initialItem)
  );

  const onAddCardFrom = (item: string, parent: string) => {
    const incomers = getIncoming(dataGraph, parent);
    const existingChild = incomers.find((id) => dataGraph.vertices[id].item.id === item);
    if (existingChild) {
      setDataGraph(collapseDescendants(dataGraph, parent, existingChild))
    } else {
      setDataGraph(addChildItemNode(dataGraph, newId(), item, parent));
    }
  }

  const onAddCard = useCallback((item: string) => {
    setDataGraph(addItemNode(dataGraph, newId(), item));
  }, [dataGraph]);

  const onCardClose = (item: string) => {
    const newGraph = deleteItemNode(dataGraph, item);
    setDataGraph(newGraph);
  }

  const onResetGraph = useCallback(() => setDataGraph(createItemGraph(factorioData)), []);

  const onRecipeSelect = (item: string, recipeI: number) => {
    setDataGraph(changeRecipe(dataGraph, item, recipeI));
  } 

  const onCrafterSelect = (item: string, crafterI: number) => {
    setDataGraph(changeCrafter(dataGraph, item, crafterI))
  }

  const onConnect = useCallback(({ source, target }: Connection) => {
    setDataGraph(connectNodes(dataGraph, source, target));
  }, [dataGraph]);

  const [nodes, setNodes, onNodesChange] = useNodesState<RecipeNodeType>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [viewport, setViewport] = useState({ x: 0, y: 0, zoom: 1 });
  const onViewportChange = useCallback((viewport: Viewport) => setViewport(viewport), []);

  useEffect(() => {    
    const newNodes: RecipeNodeType[] = Object.entries(dataGraph.vertices).map(([id, data]) => {
      const newData: RecipeNodeData = {
        ...data,
        childItems: getIncoming(dataGraph, id).map((id) => dataGraph.vertices[id].item.id),
        onRecipeSelect: (recipeI) => onRecipeSelect(id, recipeI),
        onCrafterSelect: (crafterI) => onCrafterSelect(id, crafterI),
        onInputExpand: (item) => onAddCardFrom(item, id),
        onCardClose: () => onCardClose(id)
      }
      const oldNode = nodes.find((node) => node.id === id);
      if (oldNode) {
        return { ...oldNode, data: newData };
      } else {
        return {
          id: id,
          type: 'recipeNode',
          position: getInitialNodePosition(id, dataGraph, nodes, viewport),
          data: newData
        };
      }
    });
    const newEdges: Edge[] = Object.entries(dataGraph.edges)
      .map(([from, fromMap]) => Object.entries(fromMap)
        .map(([to, data]) => ({
          id: `${from}->${to}`,
          source: from,
          target: to,
          label: data.input && `${data.input}:${data.output}`,
          className: 'graph-edge',
        } as Edge))
      ).flat();
    setNodes(newNodes);
    setEdges(newEdges);
  }, [dataGraph]);
  
  return (
    <>
      <div style={{ position: 'absolute', zIndex: 1 }}>
        <ItemsTable
          itemsMap={factorioData.items}
          onResetGraph={onResetGraph}
          onItemClick={onAddCard}
        />
      </div>
      <div className='graph-flow' style={{ width: '100vw', height: '100vh' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          viewport={viewport}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onViewportChange={onViewportChange}
          onConnect={onConnect}
          fitView
        />
      </div>
    </>
  );
}