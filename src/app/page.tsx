export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>Sentinel API</h1>
      <p style={{ marginTop: 0 }}>
        Backend API con Next.js (Route Handlers) y arquitectura hexagonal.
      </p>
      <ul>
        <li>
          <a href="/api/health">/api/health</a>
        </li>
        <li>
          <a href="/api/users">/api/users</a>
        </li>
        <li>
          <a href="/api/skills">/api/skills</a>
        </li>
        <li>
          <a href="/api/models">/api/models</a>
        </li>
      </ul>
    </main>
  );
}
