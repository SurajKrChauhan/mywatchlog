export default async function handler(req, res) {
  const path = typeof req.query.path === "string" ? req.query.path : "";
  if (!path.startsWith("/") || path.includes("..")) {
    return res.status(400).json({ error: "Invalid catalogue path" });
  }

  const token = process.env.TMDB_API_READ_ACCESS_TOKEN;
  const apiKey = process.env.TMDB_API_KEY;
  if (!token && !apiKey) {
    return res.status(503).json({ error: "TMDB credentials are not configured" });
  }

  const url = new URL("https://api.themoviedb.org/3" + path);
  if (apiKey) url.searchParams.set("api_key", apiKey);

  try {
    const response = await fetch(url, {
      headers: token ? { Authorization: "Bearer " + token, accept: "application/json" } : { accept: "application/json" }
    });
    const data = await response.json();
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(response.status).json(data);
  } catch {
    return res.status(502).json({ error: "Could not reach the TMDB catalogue" });
  }
}