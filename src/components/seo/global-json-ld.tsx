import { JsonLdScript } from "@/components/seo/json-ld-script";
import { buildGlobalSchemas } from "@/lib/json-ld";

export function GlobalJsonLd() {
  return <JsonLdScript data={buildGlobalSchemas()} />;
}
