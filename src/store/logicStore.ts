import { create } from "zustand";
import type { LogicState, NodeId } from "../types";
import { detectCycle } from "../utils/detectCycle";

interface Store extends LogicState {
  addNode: (parentId: NodeId) => void;
  updateCondition: (id: NodeId, value: string) => void;
  addLink: (from: NodeId, to: NodeId) => void;
  deleteNode: (id: NodeId) => void;
  hasCycle: boolean;
  cycleNodes: NodeId[];
}

export const useLogicStore = create<Store>((set) => ({
  nodes: {
    root: {
      id: "root",
      condition: "Start",
      children: [],
      links: [],
    },
  },
  rootId: "root",
  hasCycle: false,
  cycleNodes: [],


  addNode: (parentId) => {
    const id = crypto.randomUUID();

    set((state) => {
    
      state.nodes[id] = {
        id,
        condition: "",
        children: [],
        links: [],
      };

      
      if (state.nodes[parentId]) {
        state.nodes[parentId].children.push(id);
      }

      const { hasCycle, cycleNodes } = detectCycle(state.nodes);

      return {
        ...state,
        hasCycle,
        cycleNodes,
      };
    });
  },

  
  updateCondition: (id, value) => {
    set((state) => {
      if (state.nodes[id]) {
        state.nodes[id].condition = value;
      }
      return { ...state };
    });
  },

  
  addLink: (from, to) => {
    set((state) => {
      
      if (!state.nodes[from] || !state.nodes[to]) return state;

      
      if (!state.nodes[from].links.includes(to)) {
        state.nodes[from].links.push(to);
      }

      const { hasCycle, cycleNodes } = detectCycle(state.nodes);

      return {
        ...state,
        hasCycle,
        cycleNodes,
      };
    });
  },

  
  deleteNode: (id) => {
    set((state) => {
      
      if (id === "root") return state;

      
      delete state.nodes[id];

      
      Object.values(state.nodes).forEach((node) => {
        node.children = node.children.filter((c) => c !== id);
        node.links = node.links.filter((l) => l !== id);
      });

      const { hasCycle, cycleNodes } = detectCycle(state.nodes);

      return {
        ...state,
        hasCycle,
        cycleNodes,
      };
    });
  },
}));