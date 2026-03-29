import { NodeTree } from "./components/NodeTree";
import { useLogicStore } from "./store/logicStore";

function App() {
  const { rootId, hasCycle } = useLogicStore();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Logic Flow Mapper</h1>

      {hasCycle && (
        <div className="text-red-600 mb-3">
          ⚠ Cycle detected! Fix logic.
        </div>
      )}

      <NodeTree id={rootId} />

      <button
        disabled={hasCycle}
        className={`mt-4 px-4 py-2 rounded ${
          hasCycle ? "bg-gray-400" : "bg-green-500 text-white"
        }`}
      >
        Simulate Logic
      </button>
    </div>
  );
}

export default App;