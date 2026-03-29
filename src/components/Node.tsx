// import { useLogicStore } from "../store/logicStore";

// export const Node = ({ id }: { id: string }) => {
//   const { nodes, addNode, updateCondition, addLink } = useLogicStore();
//   const node = nodes[id];
// const { deleteNode } = useLogicStore();
//   return (
//     <div className="border p-4 rounded mb-3 bg-white shadow">
//       <input
//         value={node.condition}
//         onChange={(e) => updateCondition(id, e.target.value)}
//         placeholder="Enter condition"
//         className="border p-2 w-full mb-2"
//       />

//       <div className="flex gap-2">
//         <button
//           onClick={() => addNode(id)}
//           className="bg-blue-500 text-white px-2 py-1 rounded"
//         >
//           + Child
//         </button>

//         <button
//           onClick={() => {
//             // const target = prompt("Enter node ID to link:");
//             const { nodes, addLink } = useLogicStore();
//             if (target) addLink(id, target);
//           }}
//           className="bg-purple-500 text-white px-2 py-1 rounded"
//         >
//           Link
//         </button>

//         <select
//   onChange={(e) => addLink(id, e.target.value)}
//   className="border p-1 rounded"
// >
//   <option value="">Link to...</option>
//   {Object.keys(nodes).map((nid) => (
//     <option key={nid} value={nid}>
//       {nid}
//     </option>
//   ))}
// </select>

//         <button
//   onClick={() => deleteNode(id)}
//   className="bg-red-500 text-white px-2 py-1 rounded"
// >
//   Delete
// </button>
//       </div>
//     </div>
//   );
// };

import { useLogicStore } from "../store/logicStore";

export const Node = ({ id }: { id: string }) => {
  const {
    nodes,
    addNode,
    updateCondition,
    addLink,
    deleteNode,
    cycleNodes,
  } = useLogicStore();

  const node = nodes[id];
  if (!node) return null;

  const isCycle = cycleNodes.includes(id);

  return (
    <div
      className={`border p-4 rounded mb-3 shadow ${
        isCycle ? "border-red-500 bg-red-100" : "bg-white"
      }`}
    >
      {/* 🔹 Show Node ID */}
      <p className="text-xs text-gray-500 mb-1">ID: {id}</p>

      {/* 🔹 Input */}
      <input
        value={node.condition}
        onChange={(e) => updateCondition(id, e.target.value)}
        placeholder="Enter condition"
        className="border p-2 w-full mb-2 rounded"
      />

      {/* 🔹 Actions */}
      <div className="flex flex-wrap gap-2 items-center">
        {/* ➕ Add Child */}
        <button
          onClick={() => addNode(id)}
          className="bg-blue-500 hover:bg-blue-600 transition text-white px-3 py-1 rounded"
        >
          + Child
        </button>

        {/* 🔗 Dropdown Link */}
        <select
          onChange={(e) => {
            const target = e.target.value;
            if (target) addLink(id, target);
          }}
          className="border p-1 rounded"
        >
          <option value="">Link to...</option>
          {Object.keys(nodes).map((nid) => (
            <option key={nid} value={nid}>
              {nid}
            </option>
          ))}
        </select>

        {/* ❌ Delete */}
        {id !== "root" && (
          <button
            onClick={() => deleteNode(id)}
            className="bg-red-500 hover:bg-red-600 transition text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};