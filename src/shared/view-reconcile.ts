/** Patch owned light DOM without detaching unchanged layers or custom elements.
 * Keys are local to siblings; no DOM, markup or entity survives in a cache.
 */
export type ViewAttributeFilter = (element: Element, name: string) => boolean;
const keyAttributes = ["data-view-key", "data-room-id", "data-zone-id", "data-manual-zone-index", "data-zone-handle-index", "data-control-action", "data-mode-id", "data-room-highlight-id", "data-zone-highlight-id"];
function key(node: Node): string {
  if (!(node instanceof Element)) return "";
  let out = "";
  for (const name of keyAttributes) {
    const value = node.getAttribute(name);
    if (value !== null) out = out ? `${out}|${name}:${value}` : `${name}:${value}`;
  }
  return out;
}
function compatible(left: Node, right: Node): boolean {
  return left.nodeType === right.nodeType && (!(left instanceof Element) ||
    right instanceof Element && left.localName === right.localName && left.namespaceURI === right.namespaceURI) && key(left) === key(right);
}
export function reconcileViewElement(live: Element, next: Element, allow: ViewAttributeFilter = () => true): void {
  const liveAttrs = live.attributes;
  for (let i = liveAttrs.length - 1; i >= 0; i -= 1) {
    const attr = liveAttrs.item(i);
    if (attr && !next.hasAttribute(attr.name) && allow(live, attr.name)) live.removeAttribute(attr.name);
  }
  const nextAttrs = next.attributes;
  for (let i = 0; i < nextAttrs.length; i += 1) {
    const attribute = nextAttrs.item(i);
    if (attribute && allow(live, attribute.name) && live.getAttribute(attribute.name) !== attribute.value) live.setAttribute(attribute.name, attribute.value);
  }
  reconcileViewChildren(live, next, allow);
  // Native select.selectedness can be dirty after user interaction even when
  // the selected attributes match. This view is controlled by the HA model.
  if (live instanceof HTMLSelectElement && next instanceof HTMLSelectElement && live.value !== next.value) live.value = next.value;
}
export function reconcileViewChildren(live: Element | DocumentFragment, next: Element | DocumentFragment, allow: ViewAttributeFilter = () => true): void {
  let keyed: Map<string, Node[]> | null = null;
  for (let node = live.firstChild; node; node = node.nextSibling) {
    const id = key(node);
    if (id) {
      if (!keyed) keyed = new Map<string, Node[]>();
      const group = keyed.get(id);
      if (group) group.push(node);
      else keyed.set(id, [node]);
    }
  }
  let cursor = live.firstChild;
  for (let desired = next.firstChild; desired; desired = desired.nextSibling) {
    const id = key(desired);
    const group = id && keyed ? keyed.get(id) : undefined;
    let node: Node | null = cursor;
    let matchIndex = -1;
    if (id) {
      node = null;
      if (group) {
        for (let i = 0; i < group.length; i += 1) {
          const candidate = group[i];
          if (candidate && candidate.parentNode === live && compatible(candidate, desired)) {
            node = candidate;
            matchIndex = i;
            break;
          }
        }
      }
    }
    if (!node || !compatible(node, desired)) {
      // A deep clone already has the desired attributes/children. Do not walk
      // it again; attribute filters protect retained nodes, not new layers.
      const inserted = desired.cloneNode(true);
      live.insertBefore(inserted, cursor);
      cursor = inserted.nextSibling;
      continue;
    }
    if (node !== cursor) live.insertBefore(node, cursor);
    if (group && matchIndex !== -1) group.splice(matchIndex, 1);
    if (node instanceof Element && desired instanceof Element) reconcileViewElement(node, desired, allow);
    else if (node.nodeValue !== desired.nodeValue) node.nodeValue = desired.nodeValue;
    cursor = node.nextSibling;
  }
  while (cursor) { const obsolete = cursor; cursor = cursor.nextSibling; live.removeChild(obsolete); }
}
