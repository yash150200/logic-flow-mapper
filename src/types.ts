export type NodeId = string;

export interface LogicNode {
  id: NodeId;
  condition: string;
  children: NodeId[];
  links: NodeId[];
}

export interface LogicState {
  nodes: Record<NodeId, LogicNode>;
  rootId: NodeId;
}