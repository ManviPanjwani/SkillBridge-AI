import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type SkillMatrixProps = {
  alreadyHave: string[];
  partiallyCovered: string[];
  missing: string[];
};

const categories = [
  { label: "Frontend", terms: ["react", "next", "ui", "tailwind", "app router"] },
  { label: "Backend", terms: ["node", "api", "prisma", "postgres", "database", "route"] },
  { label: "AI", terms: ["openai", "llm", "prompt", "model", "structured", "evaluation"] },
  { label: "Delivery", terms: ["vercel", "deployment", "observability", "testing", "background"] }
];

function categoryForSkill(skill: string) {
  const normalized = skill.toLowerCase();
  return categories.find((category) => category.terms.some((term) => normalized.includes(term)))?.label ?? "General";
}

function buildRows({ alreadyHave, partiallyCovered, missing }: SkillMatrixProps) {
  const grouped = new Map<string, { alreadyHave: string[]; partiallyCovered: string[]; missing: string[] }>();

  for (const label of [...categories.map((category) => category.label), "General"]) {
    grouped.set(label, { alreadyHave: [], partiallyCovered: [], missing: [] });
  }

  for (const skill of alreadyHave) grouped.get(categoryForSkill(skill))?.alreadyHave.push(skill);
  for (const skill of partiallyCovered) grouped.get(categoryForSkill(skill))?.partiallyCovered.push(skill);
  for (const skill of missing) grouped.get(categoryForSkill(skill))?.missing.push(skill);

  return Array.from(grouped.entries()).filter(([, value]) =>
    value.alreadyHave.length || value.partiallyCovered.length || value.missing.length
  );
}

export function SkillMatrix(props: SkillMatrixProps) {
  const rows = buildRows(props);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skill-gap matrix</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-3 font-medium">Area</th>
              <th className="py-2 pr-3 font-medium">Already have</th>
              <th className="py-2 pr-3 font-medium">Partial</th>
              <th className="py-2 pr-3 font-medium">Missing</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b last:border-0">
                <td className="py-3 pr-3 font-medium">{label}</td>
                <td className="py-3 pr-3"><SkillGroup items={value.alreadyHave} /></td>
                <td className="py-3 pr-3"><SkillGroup items={value.partiallyCovered} /></td>
                <td className="py-3 pr-3"><SkillGroup items={value.missing} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

function SkillGroup({ items }: { items: string[] }) {
  if (!items.length) {
    return <span className="text-xs text-muted-foreground">None</span>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => <Badge key={item}>{item}</Badge>)}
    </div>
  );
}
