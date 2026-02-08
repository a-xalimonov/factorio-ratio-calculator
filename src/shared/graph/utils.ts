import type { EdgeData, Graph, VertexData } from "./types";

export function createGraph<
  V extends VertexData = VertexData,
  E extends EdgeData = EdgeData
>(graph?: Graph<V, E>): Graph<V, E> {
  return {
    vertices: graph?.vertices ?? {},
    edges: graph?.edges ?? {},
  };
};

export function setVertex<
  V extends VertexData = VertexData,
  E extends EdgeData = EdgeData
>(graph: Graph<V, E>, id: string, data: V): Graph<V, E> {
  return {
    vertices: { ...graph.vertices, [id]: data },
    edges: { [id]: {}, ...graph.edges }
  };
};

export function deleteVertex<
  V extends VertexData = VertexData,
  E extends EdgeData = EdgeData
>(graph: Graph<V, E>, id: string): Graph<V, E> {
  const newVertices = { ...graph.vertices };
  delete newVertices[id];

  const newEdges = { ...graph.edges };
  delete newEdges[id];

  Object.entries(newEdges).forEach(([from, to]) => {
    const fromMap = { ...to };
    delete fromMap[id];
    newEdges[from] = fromMap;
  })

  return {
    vertices: newVertices,
    edges: newEdges
  }
};

export function setEdge<
  V extends VertexData = VertexData,
  E extends EdgeData = EdgeData
>(graph: Graph<V, E>, from: string, to: string, data: E): Graph<V, E> {
  if (!graph.vertices[from] || !graph.vertices[to]) return graph;
  return {
    ...graph,
    edges: { ...graph.edges, [from]: { ...graph.edges[from], [to]: data } }
  };
};

export function deleteEdge<
  V extends VertexData = VertexData,
  E extends EdgeData = EdgeData
>(graph: Graph<V, E>, from: string, to: string): Graph<V, E> {
  if (!graph.edges[from][to]) return graph;

  const fromMap = { ...graph.edges[from] };
  delete fromMap[to];
  return {
    ...graph,
    edges: {
      ...graph.edges,
      [from]: fromMap
    }
  };
};

export function hasIncoming(graph: Graph, to: string): Boolean {
  return Object.values(graph.edges).some((fromMap) => Boolean(fromMap[to]));
};

export function hasOutgoing(graph: Graph, from: string): Boolean {
  return Object.values(graph.edges[from]).some(Boolean);
};

export function getIncoming(graph: Graph, to: string): string[] {
  return Object.entries(graph.edges).reduce((incoming, [from, fromMap]) => {
    if (fromMap[to]) return [...incoming, from];
    else return incoming;
  }, [] as string[]);
};

export function getOutgoing(graph: Graph, from: string): string[] {
  return Object.entries(graph.edges[from]).filter(([_, data]) => data).map(([to]) => to);
};

export function setIncoming<
  V extends VertexData = VertexData,
  E extends EdgeData = EdgeData
>(graph: Graph<V, E>, to: string, cb: (from: V, to: V) => E): Graph<V, E> {
  return getIncoming(graph, to).reduce((g, from) => {
    const fromData = g.vertices[from];
    const toData = g.vertices[to];
    return setEdge(g, from, to, cb(fromData, toData))
  }, graph);
}

export function setOutgoing<
  V extends VertexData = VertexData,
  E extends EdgeData = EdgeData
>(graph: Graph<V, E>, from: string, cb: (from: V, to: V) => E): Graph<V, E> {
  return getOutgoing(graph, from).reduce((g, to) => {
    const fromData = g.vertices[from];
    const toData = g.vertices[to];
    return setEdge(g, from, to, cb(fromData, toData))
  }, graph);
}
