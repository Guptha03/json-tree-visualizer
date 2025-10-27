let _idCounter = 1;

function nextId() {
  return `node-${_idCounter++}`;
}

export function jsonToNodes(data, parentId = null, path = "$", depth = 0, x = 0) {
  const nodes = [];
  const edges = [];

  const id = nextId();
  const isObject = typeof data === "object" && data !== null && !Array.isArray(data);
  const isArray = Array.isArray(data);

  const labelBase = isObject ? `${path} {object}` : isArray ? `${path} [array]` : `${path}: ${String(data)}`;

  const node = {
    id,
    type: "default",
    data: { label: labelBase, raw: data, path },
    position: { x: depth * 200 + x, y: depth * 120 }
  };

  nodes.push(node);

  if (parentId) {
    edges.push({ id: `e-${parentId}-${id}`, source: parentId, target: id, animated: false });
  }

  if (isObject) {
    let i = 0;
    for (const [k, v] of Object.entries(data)) {
      const childPath = `${path}.${k}`;
      const child = jsonToNodes(v, id, childPath, depth + 1, x + i * 220);
      nodes.push(...child.nodes);
      edges.push(...child.edges);
      i++;
    }
  } else if (isArray) {
    for (let i = 0; i < data.length; i++) {
      const childPath = `${path}[${i}]`;
      const child = jsonToNodes(data[i], id, childPath, depth + 1, x + i * 220);
      nodes.push(...child.nodes);
      edges.push(...child.edges);
    }
  }

  return { nodes, edges };
}