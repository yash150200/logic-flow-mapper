import { useLogicStore } from "../store/logicStore";
import { Node } from "./Node";

export const NodeTree = ({ id }: { id: string }) => {
  const { nodes } = useLogicStore();
  const node = nodes[id];

  return (
    <div className="ml-6 border-l pl-4">
      <Node id={id} />

      {node.children.map((childId) => (
        <NodeTree key={childId} id={childId} />
      ))}
    </div>
  );
};