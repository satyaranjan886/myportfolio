"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  fadeOnly,
  motionDuration,
  motionEase,
} from "@/components/animations/motion-tokens";
import {
  architectureLanes,
  getGeneralizedArchitecture,
} from "@/content/architecture";
import { cn } from "@/lib/utils";

export function ArchitectureDiagram({ className }: { className?: string }) {
  const nodes = useMemo(() => getGeneralizedArchitecture(), []);
  const byId = useMemo(
    () => new Map(nodes.map((node) => [node.id, node])),
    [nodes],
  );
  const [activeId, setActiveId] = useState<string>("api");
  const active = byId.get(activeId) ?? nodes[0];
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : motionDuration.fast;

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[var(--ds-radius-lg)] border border-border bg-card shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      <figcaption className="flex flex-col gap-1 border-b border-border px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:px-6">
        <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
          Generalized production architecture
        </span>
        <span className="text-xs text-muted-foreground">
          Not tied to a specific client project
        </span>
      </figcaption>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,1.4fr)_minmax(14rem,18rem)]">
        <div className="space-y-3 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--accent)_10%,transparent),transparent_55%)] p-4 sm:p-6">
          {architectureLanes.map((lane, laneIndex) => (
            <div key={lane.id} className="space-y-2">
              <p className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
                {lane.label}
              </p>
              <ul
                className={cn(
                  "grid gap-2",
                  lane.nodeIds.length > 1
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1",
                )}
              >
                {lane.nodeIds.map((nodeId) => {
                  const node = byId.get(nodeId);
                  if (!node) return null;
                  const selected = activeId === node.id;

                  return (
                    <li key={node.id}>
                      <motion.button
                        type="button"
                        onMouseEnter={() => setActiveId(node.id)}
                        onFocus={() => setActiveId(node.id)}
                        onClick={() => setActiveId(node.id)}
                        aria-pressed={selected}
                        className={cn(
                          "w-full rounded-[var(--ds-radius-md)] border px-3 py-3 text-left transition-[border-color,background-color] duration-150",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          selected
                            ? "border-accent bg-accent-soft shadow-[var(--shadow-soft)]"
                            : "border-border bg-background/80 hover:border-accent/40",
                        )}
                        whileHover={
                          reduceMotion || selected ? undefined : { y: -2 }
                        }
                        transition={{ duration, ease: motionEase }}
                      >
                        <span className="font-mono text-sm font-medium tracking-wide text-foreground">
                          {node.label}
                        </span>
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
              {laneIndex < architectureLanes.length - 1 ? (
                <div
                  aria-hidden
                  className="flex justify-center py-1 text-border"
                >
                  ↓
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <aside
          className="border-t border-border bg-muted/40 p-5 lg:border-t-0 lg:border-l"
          aria-live="polite"
        >
          <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
            Component detail
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active?.id ?? "empty"}
              initial={reduceMotion ? false : fadeOnly.hidden}
              animate={fadeOnly.visible}
              exit={reduceMotion ? undefined : fadeOnly.hidden}
              transition={{ duration, ease: motionEase }}
            >
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                {active?.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {active?.description}
              </p>
            </motion.div>
          </AnimatePresence>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Hover or focus a node to inspect its role. This diagram describes a
            typical production shape used across AI/SaaS systems.
          </p>
        </aside>
      </div>
    </figure>
  );
}
