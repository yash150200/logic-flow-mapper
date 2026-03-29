// import { create } from "zustand";
// import type { LogicState, NodeId } from "../types";
// import { detectCycle } from "../utils/detectCycle";

// interface Store extends LogicState {
//   addNode: (parentId: NodeId) => void;
//   updateCondition: (id: NodeId, value: string) => void;
//   addLink: (from: NodeId, to: NodeId) => void;
//   deleteNode: (id: NodeId) => void;
//   hasCycle: boolean;
//   cycleNodes: NodeId[];
// }

// export const useLogicStore = create<Store>((set) => ({
//   nodes: {
//     root: { id: "root", condition: "Start", children: [], links: [] },
//   },
//   rootId: "root",
//   hasCycle: false,
//   cycleNodes: [],

//   // ➕ ADD NODE
//   addNode: (parentId) => {
//     const id = crypto.randomUUID();

//     set((state) => {
//       state.nodes[id] = {
//         id,
//         condition: "",
//         children: [],
//         links: [],
//       };

//       // attach to parent
//       if (state.nodes[parentId]) {
//         state.nodes[parentId].children.push(id);
//       }

//       const { hasCycle, cycleNodes } = detectCycle(state.nodes);

//       return { ...state, hasCycle, cycleNodes };
//     });
//   },

//   // ✏ UPDATE CONDITION
//   updateCondition: (id, value) => {
//     set((state) => {
//       if (state.nodes[id]) {
//         state.nodes[id].condition = value;
//       }
//       return { ...state };
//     });
//   },

//   // 🔗 ADD LINK
//   addLink: (from, to) => {
//     set((state) => {
//       if (!state.nodes[from] || !state.nodes[to]) return state;

//       // avoid duplicate links
//       if (!state.nodes[from].links.includes(to)) {
//         state.nodes[from].links.push(to);
//       }

//       const { hasCycle, cycleNodes } = detectCycle(state.nodes);

//       return { ...state, hasCycle, cycleNodes };
//     });
//   },

//   // ❌ DELETE NODE
//   deleteNode: (id) => {
//     set((state) => {
//       if (id === "root") return state; // don't delete root

//       // remove node
//       delete state.nodes[id];

//       // remove references from others
//       Object.values(state.nodes).forEach((node) => {
//         node.children = node.children.filter((c) => c !== id);
//         node.links = node.links.filter((l) => l !== id);
//       });

//       const { hasCycle, cycleNodes } = detectCycle(state.nodes);

//       return { ...state, hasCycle, cycleNodes };
//     });
//   },
// }));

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

  // ➕ ADD NODE
  addNode: (parentId) => {
    const id = crypto.randomUUID();

    set((state) => {
      // create node
      state.nodes[id] = {
        id,
        condition: "",
        children: [],
        links: [],
      };

      // attach to parent safely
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

  // ✏ UPDATE CONDITION
  updateCondition: (id, value) => {
    set((state) => {
      if (state.nodes[id]) {
        state.nodes[id].condition = value;
      }
      return { ...state };
    });
  },

  // 🔗 ADD LINK
  addLink: (from, to) => {
    set((state) => {
      // safety check
      if (!state.nodes[from] || !state.nodes[to]) return state;

      // avoid duplicate links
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

  // ❌ DELETE NODE
  deleteNode: (id) => {
    set((state) => {
      // prevent deleting root
      if (id === "root") return state;

      // remove node
      delete state.nodes[id];

      // remove references from all nodes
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