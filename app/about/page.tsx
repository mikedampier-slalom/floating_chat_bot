import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const team = [
  { name: "Alice Chen", role: "CEO & Co-Founder" },
  { name: "Bob Martinez", role: "CTO & Co-Founder" },
  { name: "Carol Okafor", role: "Head of Design" },
  { name: "Dan Park", role: "Lead Engineer" },
];

export default function About() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <section className="mb-16">
        <Badge variant="secondary" className="mb-4">About Us</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Our Mission
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          We believe every team deserves world-class developer tools. Acme Co.
          was founded in 2024 with a simple goal: make building software
          delightful again.
        </p>
      </section>

      <Separator className="mb-16" />

      <section className="mb-16">
        <h2 className="mb-4 text-2xl font-semibold">Our Story</h2>
        <div className="space-y-4 text-muted-foreground">
          <p>
            Starting from a small garage in San Francisco, our founders shared a
            frustration with the state of developer tooling. Too many platforms
            were bloated, slow, and hard to integrate.
          </p>
          <p>
            Today, Acme Co. serves thousands of teams across the globe, helping
            them ship code faster, collaborate better, and build products their
            users love.
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold">The Team</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <Card key={member.name}>
              <CardContent className="pt-6">
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
