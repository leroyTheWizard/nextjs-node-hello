export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <main>
      <h1>Hello from Next.js</h1>
      <p>This placeholder only confirms that the Node.js project runs.</p>
      <p>Served at {new Date().toISOString()} on Node.js {process.version}.</p>
    </main>
  );
}
