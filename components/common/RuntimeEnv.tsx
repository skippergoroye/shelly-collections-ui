import { connection } from "next/server";

export default async function RuntimeEnv() {
  // Forces this component to render per-request instead of being
  // frozen into the build, so BASE_URL is read from the environment
  // the server is actually running in (not the one it was built in).
  await connection();

  const baseUrl = process.env.BASE_URL ?? process.env.NEXT_PUBLIC_BASE_URL ?? "";

  return (
    <script
      id="__ENV__"
      dangerouslySetInnerHTML={{
        __html: `window.__ENV__ = ${JSON.stringify({ BASE_URL: baseUrl })};`,
      }}
    />
  );
}
