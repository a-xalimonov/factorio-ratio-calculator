import type { Node, Viewport, XYPosition } from "@xyflow/react";
import { getOutgoing } from "../../../shared/graph";
import type { FactorioGraph } from "../../../shared/factorio-graph";

export function getInitialNodePosition(id: string, dataGraph: FactorioGraph, nodes: Node[], viewport: Viewport): XYPosition {
    let position = { x: 0, y: 0 };
    const parentId = getOutgoing(dataGraph, id)?.[0];
    const parentNode = nodes.find((node) => node.id === parentId);
    if (parentNode) {
        position.x = parentNode.position.x;
        position.y = parentNode.position.y + 400;
    } else {
        position = getCenterOfViewport(viewport);
    }
    return position;
}

export function getCenterOfViewport({ x, y, zoom }: Viewport): XYPosition {
    return {
        x: (window.innerWidth / 2 - x) / zoom - 150,
        y: (window.innerHeight / 2 - y) / zoom - 100
    };
}

export function idGenerator() {
    let i = 0;
    return () => {
        return String(i++);
    }
}