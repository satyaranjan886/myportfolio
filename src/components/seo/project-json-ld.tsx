import { JsonLdScript } from "@/components/seo/json-ld-script";
import { buildProjectSchema, isProjectSchemaEligible } from "@/lib/json-ld";
import type { Project } from "@/types";

export function ProjectJsonLd({ project }: { project: Project }) {
  if (!isProjectSchemaEligible(project)) return null;
  return <JsonLdScript data={buildProjectSchema(project)} />;
}
