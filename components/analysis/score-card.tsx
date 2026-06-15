import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ScoreCard({
  title,
  score,
  items
}: {
  title: string;
  score?: number;
  items?: string[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {title}
          {typeof score === "number" ? <span className="text-2xl text-primary">{score}</span> : null}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items ? (
          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
