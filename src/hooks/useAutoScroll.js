import { useEffect, useRef } from "react";

// Auto-scrolls a container to the bottom whenever `dependency` changes (new message).
export function useAutoScroll(dependency) {
  const containerRef = useRef(null);

  useEffect(() => {
    const node = containerRef.current;
    if (node) {
      node.scrollTop = node.scrollHeight;
    }
  }, [dependency]);

  return containerRef;
}
