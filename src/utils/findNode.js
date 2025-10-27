export function findNodeByPath(nodes, query) {
  if (!query) return null;
  const normalized = query.startsWith("$") ? query : "$." + query;
  return nodes.find(n => {
    const p = n.data?.path || "";
    return p === normalized || p.endsWith(normalized) || p.includes(normalized);
  }) || null;
}