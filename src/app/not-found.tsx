export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center" style={{ backgroundColor: "hsl(140,12%,92%)" }}>
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl" style={{ color: "hsl(150,12%,45%)" }}>
          Oops! Stránka nenalezena
        </p>
        <a
          href="/"
          className="underline hover:opacity-80"
          style={{ color: "hsl(148,62%,28%)" }}
        >
          Zpět na hlavní stránku
        </a>
      </div>
    </div>
  );
}
