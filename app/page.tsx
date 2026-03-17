import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  { title: "Lightning Fast", description: "Built on Next.js with optimized rendering for instant page loads." },
  { title: "Fully Responsive", description: "Looks great on any device, from phones to ultra-wide monitors." },
  { title: "AI-Powered Chat", description: "Floating assistant ready to help wherever you are on the site." },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <section className="mb-20">
        <Badge variant="secondary" className="mb-4">Welcome</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Build something great.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Acme Co. helps teams ship faster with modern tooling, intelligent
          assistants, and a platform that scales with you. Try the floating
          chatbot in the bottom-right corner.
        </p>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold">Features</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle className="text-base">{f.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
