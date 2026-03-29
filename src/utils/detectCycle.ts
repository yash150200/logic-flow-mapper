import type { LogicNode, NodeId } from "../types";

export function detectCycle(nodes: Record<NodeId, LogicNode>) {
  const visited = new Set<NodeId>();
  const stack = new Set<NodeId>();
  const cycleNodes = new Set<NodeId>();

  function dfs(nodeId: NodeId): boolean {
    if (stack.has(nodeId)) {
      cycleNodes.add(nodeId);
      return true;
    }

    if (visited.has(nodeId)) return false;

    const node = nodes[nodeId];
    if (!node) return false;

    visited.add(nodeId);
    stack.add(nodeId);

    const neighbors = [...node.children, ...node.links];

    for (const next of neighbors) {
      if (dfs(next)) {
        cycleNodes.add(nodeId);
        return true;
      }
    }

    stack.delete(nodeId);
    return false;
  }

  let hasCycle = false;

  for (const id of Object.keys(nodes)) {
    if (dfs(id)) {
      hasCycle = true;
      break;
    }
  }

  return {
    hasCycle,
    cycleNodes: Array.from(cycleNodes),
  };
}