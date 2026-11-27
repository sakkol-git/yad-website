/** Centred panel shared by the small account pages. */
export function AuthCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main id="main-content" className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-md border border-outline-variant/50 bg-surface p-8">
        <h1 className="mb-6 text-3xl font-light tracking-tight text-on-surface">{title}</h1>
        {children}
      </div>
    </main>
  );
}
