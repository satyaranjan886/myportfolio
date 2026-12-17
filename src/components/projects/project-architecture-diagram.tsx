"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { ArchitectureNode } from "@/types";

type TreeNode = ArchitectureNode & { children: TreeNode[] };

function buildTree(nodes: ArchitectureNode[]): TreeNode[] {
  const map = new Map<string, TreeNode>();
  for (const node of nodes) {
    map.set(node.id, { ...node, children: [] });
  }

  const roots: TreeNode[] = [];
  for (const node of map.values()) {
    if (node.parentId && map.has(node.parentId)) {
      map.get(node.parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}

function ArchitectureNodeCard({
  node,
  activeId,
  onSelect,
}: {
  node: TreeNode;
  activeId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const isActive = activeId === node.id;

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => onSelect(isActive ? null : node.id)}
        onMouseEnter={() => onSelect(node.id)}
        onFocus={() => onSelect(node.id)}
        className={cn(
          "w-full rounded-[var(--ds-radius-md)] border px-3 py-2.5 text-left transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isActive
            ? "border-accent bg-accent-soft"
            : "border-border bg-card hover:border-accent/40",
        )}
        aria-expanded={isActive}
        aria-controls={`arch-desc-${node.id}`}
      >
        <span className="font-mono text-sm font-medium tracking-wide">
          {node.label}
        </span>
      </button>

      {/* No opacity dimming on the description: 70% opacity dropped the
          contrast ratio below the AA threshold (muted-foreground on card). */}
      <p
        id={`arch-desc-${node.id}`}
        className={cn(
          "text-sm leading-relaxed transition-colors",
          isActive ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {node.description}
      </p>

      {node.children.length > 0 ? (
        <ul className="space-y-3 border-l border-border pl-4">
          {node.children.map((child) => (
            <li key={child.id}>
              <ArchitectureNodeCard
                node={child}
                activeId={activeId}
                onSelect={onSelect}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function ProjectArchitectureDiagram({
  nodes,
  className,
  caption = "Project architecture",
}: {
  nodes: ArchitectureNode[];
  className?: string;
  caption?: string;
}) {
  const tree = useMemo(() => buildTree(nodes), [nodes]);
  const [activeId, setActiveId] = useState<string | null>(tree[0]?.id ?? null);

  if (nodes.length === 0) return null;

  return (
    <figure
      className={cn(
        "rounded-[var(--ds-radius-lg)] border border-border bg-muted/30 p-4 sm:p-6",
        className,
      )}
    >
      <figcaption className="mb-4 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
        {caption}
      </figcaption>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(12rem,16rem)]">
        <ul className="space-y-4">
          {tree.map((node) => (
            <li key={node.id}>
              <ArchitectureNodeCard
                node={node}
                activeId={activeId}
                onSelect={setActiveId}
              />
            </li>
          ))}
        </ul>
        <aside className="rounded-[var(--ds-radius-md)] border border-border bg-card p-4 text-sm text-muted-foreground">
          <p className="font-mono text-xs tracking-[0.14em] text-foreground uppercase">
            Selected
          </p>
          <p className="mt-2 font-medium text-foreground">
            {nodes.find((node) => node.id === activeId)?.label ?? "—"}
          </p>
          <p className="mt-2 leading-relaxed">
            {nodes.find((node) => node.id === activeId)?.description ??
              "Select a component to inspect its role."}
          </p>
        </aside>
      </div>
    </figure>
  );
}
