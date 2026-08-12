import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";
import type { OpenSourceRepo } from "@/types";

export function OpenSourceCard({
  repo,
  className,
}: {
  repo: OpenSourceRepo;
  className?: string;
}) {
  return (
    <Card interactive className={cn("h-full", className)}>
      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {repo.language ? <Badge variant="muted">{repo.language}</Badge> : null}
          {typeof repo.stars === "number" ? (
            <Badge variant="outline" className="gap-1">
              <Star className="h-3 w-3" aria-hidden />
              <span className="font-mono tabular-nums">{repo.stars}</span>
              <span className="sr-only">stars</span>
            </Badge>
          ) : null}
        </div>
        <h3 className="text-lg font-semibold tracking-tight">
          <TextLink href={repo.url} external className="text-foreground hover:text-accent">
            {repo.name}
          </TextLink>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {repo.description}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {repo.topics && repo.topics.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Topics">
            {repo.topics.map((topic) => (
              <li key={topic}>
                <Badge variant="outline">{topic}</Badge>
              </li>
            ))}
          </ul>
        ) : null}
        <TextLink href={repo.url} external className="inline-flex min-h-11 items-center text-sm font-medium">
          View repository
        </TextLink>
      </CardContent>
    </Card>
  );
}
