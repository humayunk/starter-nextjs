export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold tracking-tight">
        {{PROJECT_NAME}}
      </h1>
      <p className="mt-4 text-muted-foreground">
        Get started by editing <code className="font-mono text-sm">src/app/page.tsx</code>
      </p>
    </main>
  );
}
