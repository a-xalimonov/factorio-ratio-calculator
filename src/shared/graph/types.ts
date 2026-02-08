export type VertexData = Record<string, unknown>;
export type EdgeData = Record<string, unknown>;

export type Graph<V extends VertexData = VertexData, E extends EdgeData = EdgeData> = Readonly<{
  vertices: Readonly<{
    [id: string]: V
  }>,
  edges: Readonly<{
    [from: string]: Readonly<{
      [to: string]: E
    }>
  }>
}>;
