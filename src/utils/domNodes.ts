// Plugin scripts have no `Node` / `Element` globals: `instanceof Element`
// throws "ReferenceError: Element is not defined".

export function asDomNode(target: EventTarget | null | undefined): Node | null {
  const node = target as { nodeType?: unknown } | null | undefined;
  return node && typeof node.nodeType === "number" ? (target as Node) : null;
}

export function asDomElement(
  target: EventTarget | null | undefined,
): Element | null {
  const node = asDomNode(target);
  return node?.nodeType === 1 ? (node as Element) : null;
}
